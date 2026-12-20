"use client";

import React, { useState, useRef } from "react";
import { Upload, Pause, Play, RotateCcw, X, CheckCircle2, AlertCircle, Film, Image as ImageIcon } from "lucide-react";
import { GALLERY_CATEGORIES } from "@/lib/constants";

const MAX_IMAGE_BYTES = 500 * 1024 * 1024;
const MAX_VIDEO_BYTES = 1024 * 1024 * 1024;
const CHUNK_SIZE = 4 * 1024 * 1024; // 4 MB

interface UploadQueueItem {
  localId: string;
  file: File;
  title: string;
  category: string;
  caption: string;
  mediaType: "image" | "video";
  previewUrl: string;
  uploadId?: string;
  totalChunks: number;
  uploadedChunks: number;
  status: "queued" | "uploading" | "paused" | "completed" | "error" | "cancelled";
  error?: string;
}

interface AdminMediaUploaderProps {
  onComplete: () => void;
}

export default function AdminMediaUploader({ onComplete }: AdminMediaUploaderProps) {
  const [queue, setQueue] = useState<UploadQueueItem[]>([]);
  const [category, setCategory] = useState<string>("Blouses");
  const [customCategory, setCustomCategory] = useState("");
  const [caption, setCaption] = useState("");
  const [sourceSite, setSourceSite] = useState("Vaishakhi Boutique Upload");
  const [photographer, setPhotographer] = useState("Vaishakhi Boutique");
  const [licenseInfo, setLicenseInfo] = useState("Owner-Provided Boutique Asset");
  const [isFeatured, setIsFeatured] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const pausedSetRef = useRef<Set<string>>(new Set());
  const cancelledSetRef = useRef<Set<string>>(new Set());

  const updateItem = (localId: string, patch: Partial<UploadQueueItem>) => {
    setQueue((prev) => prev.map((item) => (item.localId === localId ? { ...item, ...patch } : item)));
  };

  const addFiles = (files: FileList | File[]) => {
    const chosenCat = customCategory.trim() || category;
    const newItems: UploadQueueItem[] = [];

    Array.from(files).forEach((file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      const isImage = ["jpg", "jpeg", "png", "webp"].includes(ext);
      const isVideo = ["mp4", "mov", "webm"].includes(ext);

      if (!isImage && !isVideo) {
        newItems.push({
          localId: `${Date.now()}-${Math.random()}`,
          file,
          title: file.name.replace(/\.[^/.]+$/, ""),
          category: chosenCat,
          caption,
          mediaType: "image",
          previewUrl: "",
          totalChunks: 1,
          uploadedChunks: 0,
          status: "error",
          error: "Unsupported format. Allowed: JPG, JPEG, PNG, WEBP, MP4, MOV, WEBM.",
        });
        return;
      }

      const maxLimit = isImage ? MAX_IMAGE_BYTES : MAX_VIDEO_BYTES;
      if (file.size > maxLimit) {
        newItems.push({
          localId: `${Date.now()}-${Math.random()}`,
          file,
          title: file.name.replace(/\.[^/.]+$/, ""),
          category: chosenCat,
          caption,
          mediaType: isImage ? "image" : "video",
          previewUrl: "",
          totalChunks: 1,
          uploadedChunks: 0,
          status: "error",
          error: isImage ? "Image exceeds 500 MB limit." : "Video exceeds 1 GB limit.",
        });
        return;
      }

      newItems.push({
        localId: `${Date.now()}-${Math.random()}`,
        file,
        title: file.name.replace(/\.[^/.]+$/, ""),
        category: chosenCat,
        caption,
        mediaType: isImage ? "image" : "video",
        previewUrl: URL.createObjectURL(file),
        totalChunks: Math.ceil(file.size / CHUNK_SIZE),
        uploadedChunks: 0,
        status: "queued",
      });
    });

    setQueue((prev) => [...newItems, ...prev]);
  };

  const runUpload = async (item: UploadQueueItem) => {
    pausedSetRef.current.delete(item.localId);
    cancelledSetRef.current.delete(item.localId);

    updateItem(item.localId, { status: "uploading", error: undefined });

    try {
      let uploadId = item.uploadId;
      let startChunk = item.uploadedChunks;

      if (!uploadId) {
        const initRes = await fetch("/api/admin/upload/init", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            file_name: item.file.name,
            mime_type: item.file.type,
            total_size: item.file.size,
            title: item.title,
            category: item.category,
            caption: item.caption,
            source_website: sourceSite,
            photographer,
            license_info: licenseInfo,
            is_featured: isFeatured,
          }),
        });
        const initJson = await initRes.json();
        if (!initRes.ok) {
          throw new Error(initJson.error || "Failed to initialize upload.");
        }
        uploadId = initJson.upload_id as string;
        startChunk = 0;
        updateItem(item.localId, { uploadId, totalChunks: initJson.total_chunks });
      }

      const totalChunks = Math.ceil(item.file.size / CHUNK_SIZE);

      for (let idx = startChunk; idx < totalChunks; idx++) {
        if (cancelledSetRef.current.has(item.localId)) {
          await fetch(`/api/admin/upload/abort?upload_id=${encodeURIComponent(uploadId)}`, {
            method: "DELETE",
          });
          updateItem(item.localId, { status: "cancelled" });
          return;
        }

        if (pausedSetRef.current.has(item.localId)) {
          updateItem(item.localId, { status: "paused", uploadedChunks: idx, uploadId });
          return;
        }

        const start = idx * CHUNK_SIZE;
        const end = Math.min(start + CHUNK_SIZE, item.file.size);
        const slice = item.file.slice(start, end);

        let chunkOk = false;
        let lastErr = "Chunk upload failed.";
        for (let attempt = 0; attempt < 3; attempt++) {
          const res = await fetch(
            `/api/admin/upload/chunk?upload_id=${encodeURIComponent(uploadId)}&chunk_index=${idx}`,
            {
              method: "PUT",
              body: slice,
            }
          );
          if (res.ok) {
            chunkOk = true;
            break;
          }
          const errJson = await res.json().catch(() => ({}));
          lastErr = errJson.error || `HTTP ${res.status}`;
          if (res.status === 400) break; // Do not retry invalid signature
        }

        if (!chunkOk) {
          throw new Error(lastErr);
        }

        updateItem(item.localId, { uploadedChunks: idx + 1, uploadId });
      }

      const completeRes = await fetch("/api/admin/upload/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ upload_id: uploadId }),
      });
      const completeJson = await completeRes.json();
      if (!completeRes.ok) {
        throw new Error(completeJson.error || "Failed to finalize upload.");
      }

      updateItem(item.localId, { status: "completed", uploadedChunks: totalChunks });
      onComplete();
    } catch (err) {
      updateItem(item.localId, {
        status: "error",
        error: err instanceof Error ? err.message : "Upload failed.",
      });
    }
  };

  const startAllQueued = () => {
    queue
      .filter((q) => q.status === "queued" || q.status === "paused" || q.status === "error")
      .forEach((q) => {
        runUpload(q);
      });
  };

  const activeItems = queue.filter((q) => q.status !== "cancelled");
  const totalBytes = activeItems.reduce((acc, q) => acc + q.file.size, 0);
  const uploadedBytes = activeItems.reduce((acc, q) => {
    const ratio = q.totalChunks > 0 ? q.uploadedChunks / q.totalChunks : 0;
    return acc + q.file.size * ratio;
  }, 0);
  const overallPct = totalBytes > 0 ? Math.round((uploadedBytes / totalBytes) * 100) : 0;

  return (
    <div className="border border-[#EAE1D7] bg-[#F5EFE7]/40 p-5 space-y-5">
      <div>
        <h2 className="font-serif text-xl flex items-center gap-2">
          <Upload className="h-4 w-4 text-[#C8A96B]" />
          Chunked Resumable Media Uploader (Images up to 500 MB • Videos up to 1 GB)
        </h2>
        <p className="text-xs text-[#77716D] mt-1">
          Files are split into 4 MB chunks with binary signature validation, pause/resume, and automatic chunk retry.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
        >
          {GALLERY_CATEGORIES.filter((c) => c !== "All").map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Or New Category Name"
          value={customCategory}
          onChange={(e) => setCustomCategory(e.target.value)}
          className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Description / Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="text"
          placeholder="Source Website"
          value={sourceSite}
          onChange={(e) => setSourceSite(e.target.value)}
          className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Photographer / Attribution"
          value={photographer}
          onChange={(e) => setPhotographer(e.target.value)}
          className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="License Info"
          value={licenseInfo}
          onChange={(e) => setLicenseInfo(e.target.value)}
          className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
        />
      </div>

      <label className="flex items-center gap-2 text-xs">
        <input
          type="checkbox"
          checked={isFeatured}
          onChange={(e) => setIsFeatured(e.target.checked)}
        />
        Mark uploaded items as Featured
      </label>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files.length > 0) addFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed p-8 text-center transition-colors ${
          dragOver
            ? "border-[#B76E79] bg-[#FFFDF9]"
            : "border-[#C8A96B]/60 bg-[#FFFDF9]/80"
        }`}
      >
        <p className="text-sm text-[#1A1A1A] font-medium">
          Drag &amp; drop images or videos here, or select multiple files
        </p>
        <p className="text-xs text-[#77716D] mt-1">
          JPG, JPEG, PNG, WEBP (max 500 MB) • MP4, MOV, WEBM (max 1 GB)
        </p>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime,video/webm"
          onChange={(e) => e.target.files && addFiles(e.target.files)}
          className="mt-4 text-xs"
        />
      </div>

      {/* Queue & Overall Progress */}
      {activeItems.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex-1 min-w-[200px]">
              <div className="flex justify-between text-xs mb-1">
                <span>Overall Upload Progress</span>
                <span>{overallPct}%</span>
              </div>
              <div className="h-2 bg-[#EAE1D7] overflow-hidden">
                <div
                  className="h-full bg-[#C8A96B] transition-all"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={startAllQueued}
              className="bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-medium"
            >
              Start / Resume Uploads
            </button>
          </div>

          <div className="space-y-2.5">
            {activeItems.map((item) => {
              const pct =
                item.totalChunks > 0
                  ? Math.round((item.uploadedChunks / item.totalChunks) * 100)
                  : 0;
              const sizeMb = (item.file.size / (1024 * 1024)).toFixed(2);

              return (
                <div
                  key={item.localId}
                  className="bg-[#FFFDF9] border border-[#EAE1D7] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.previewUrl ? (
                      item.mediaType === "video" ? (
                        <video
                          src={item.previewUrl}
                          className="h-12 w-12 object-cover bg-[#1A1A1A] shrink-0"
                        />
                      ) : (
                        <img
                          src={item.previewUrl}
                          alt={item.title}
                          className="h-12 w-12 object-cover bg-[#F5EFE7] shrink-0"
                        />
                      )
                    ) : (
                      <span className="h-12 w-12 bg-[#F5EFE7] flex items-center justify-center shrink-0">
                        {item.mediaType === "video" ? (
                          <Film className="h-5 w-5 text-[#C8A96B]" />
                        ) : (
                          <ImageIcon className="h-5 w-5 text-[#C8A96B]" />
                        )}
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="text-xs font-medium truncate">{item.file.name}</p>
                      <p className="text-[11px] text-[#77716D]">
                        {sizeMb} MB • {item.mediaType.toUpperCase()} • {item.category} •{" "}
                        <strong className="uppercase">{item.status}</strong> ({pct}%)
                      </p>
                      {item.error && (
                        <p className="text-[11px] text-[#B76E79] flex items-center gap-1 mt-0.5">
                          <AlertCircle className="h-3 w-3" />
                          {item.error}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.status === "uploading" && (
                      <button
                        type="button"
                        onClick={() => pausedSetRef.current.add(item.localId)}
                        className="border border-[#EAE1D7] px-2.5 py-1 text-xs inline-flex items-center gap-1"
                      >
                        <Pause className="h-3 w-3" />
                        Pause
                      </button>
                    )}
                    {(item.status === "paused" || item.status === "queued") && (
                      <button
                        type="button"
                        onClick={() => runUpload(item)}
                        className="border border-[#1A1A1A] px-2.5 py-1 text-xs inline-flex items-center gap-1"
                      >
                        <Play className="h-3 w-3" />
                        {item.status === "paused" ? "Resume" : "Upload"}
                      </button>
                    )}
                    {item.status === "error" && item.uploadId && (
                      <button
                        type="button"
                        onClick={() => runUpload(item)}
                        className="border border-[#C8A96B] px-2.5 py-1 text-xs inline-flex items-center gap-1"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Retry
                      </button>
                    )}
                    {item.status === "completed" ? (
                      <CheckCircle2 className="h-4 w-4 text-[#C8A96B]" />
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          cancelledSetRef.current.add(item.localId);
                          if (item.status !== "uploading") {
                            updateItem(item.localId, { status: "cancelled" });
                          }
                        }}
                        className="text-[#77716D] hover:text-[#1A1A1A] p-1"
                        aria-label="Cancel upload"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
