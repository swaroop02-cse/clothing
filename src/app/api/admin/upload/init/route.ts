import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createUploadSession } from "@/lib/db";
import {
  DEFAULT_CHUNK_SIZE,
  MAX_IMAGE_BYTES,
  MAX_VIDEO_BYTES,
  detectMediaTypeFromExtAndMime,
} from "@/lib/media-validation";

import { getTmpUploadDir } from "@/lib/storage-paths";

const TMP_DIR = getTmpUploadDir();

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const fileName = String(body.file_name || "").trim();
    const mimeType = String(body.mime_type || "").trim();
    const totalSize = Number(body.total_size || 0);
    const title = String(body.title || "").trim();
    const category = String(body.category || "").trim();

    if (!fileName || !title || !category || totalSize <= 0) {
      return NextResponse.json(
        { error: "File name, size, title, and category are required." },
        { status: 400 }
      );
    }

    const ext = path.extname(fileName).toLowerCase();
    const mediaType = detectMediaTypeFromExtAndMime(ext, mimeType);
    if (!mediaType) {
      return NextResponse.json(
        { error: "Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP, MP4, MOV, WEBM." },
        { status: 400 }
      );
    }

    const maxAllowed = mediaType === "image" ? MAX_IMAGE_BYTES : MAX_VIDEO_BYTES;
    if (totalSize > maxAllowed) {
      return NextResponse.json(
        {
          error:
            mediaType === "image"
              ? "Image exceeds the 500 MB maximum limit."
              : "Video exceeds the 1 GB maximum limit.",
        },
        { status: 413 }
      );
    }

    if (!fs.existsSync(TMP_DIR)) {
      fs.mkdirSync(TMP_DIR, { recursive: true });
    }

    const uploadId = crypto.randomUUID();
    const chunkSize = DEFAULT_CHUNK_SIZE;
    const totalChunks = Math.ceil(totalSize / chunkSize);
    const tempPath = path.join(TMP_DIR, `${uploadId}${ext}.part`);

    // Create empty temp file
    fs.writeFileSync(tempPath, Buffer.alloc(0));

    const uploadSession = createUploadSession({
      upload_id: uploadId,
      file_name: fileName,
      media_type: mediaType,
      mime_type: mimeType || (mediaType === "image" ? "image/jpeg" : "video/mp4"),
      total_size: totalSize,
      chunk_size: chunkSize,
      total_chunks: totalChunks,
      uploaded_chunks: [],
      temp_path: tempPath,
      title,
      category,
      caption: String(body.caption || "").trim(),
      source_website: String(body.source_website || "Vaishakhi Boutique Upload").trim(),
      photographer: String(body.photographer || "Vaishakhi Boutique").trim(),
      license_info: String(body.license_info || "Owner-Provided Boutique Asset").trim(),
      is_featured: body.is_featured ? 1 : 0,
      status: "in_progress",
    });

    return NextResponse.json(
      {
        upload_id: uploadSession.upload_id,
        chunk_size: uploadSession.chunk_size,
        total_chunks: uploadSession.total_chunks,
        media_type: uploadSession.media_type,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to initialize upload session." }, { status: 400 });
  }
}
