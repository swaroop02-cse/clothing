import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  createGalleryItem,
  getUploadSession,
  updateUploadSessionStatus,
} from "@/lib/db";
import { sanitizeBaseName } from "@/lib/media-validation";

import { getMediaDir } from "@/lib/storage-paths";

const MEDIA_DIR = getMediaDir();

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const uploadId = String(body.upload_id || "").trim();
    const uploadSession = getUploadSession(uploadId);

    if (!uploadSession || uploadSession.status !== "in_progress") {
      return NextResponse.json({ error: "Active upload session not found." }, { status: 404 });
    }

    if (uploadSession.uploaded_chunks.length !== uploadSession.total_chunks) {
      return NextResponse.json(
        {
          error: `Incomplete upload: received ${uploadSession.uploaded_chunks.length} of ${uploadSession.total_chunks} chunks.`,
        },
        { status: 400 }
      );
    }

    if (!fs.existsSync(uploadSession.temp_path)) {
      return NextResponse.json({ error: "Temporary upload file missing." }, { status: 404 });
    }

    const stat = fs.statSync(uploadSession.temp_path);
    if (stat.size !== uploadSession.total_size) {
      return NextResponse.json(
        { error: `File size mismatch (${stat.size} vs ${uploadSession.total_size}).` },
        { status: 400 }
      );
    }

    if (!fs.existsSync(MEDIA_DIR)) {
      fs.mkdirSync(MEDIA_DIR, { recursive: true });
    }

    const ext = path.extname(uploadSession.file_name).toLowerCase();
    const safeBase = sanitizeBaseName(uploadSession.title || uploadSession.file_name);
    const finalFileName = `${safeBase}-${uploadId.slice(0, 8)}${ext}`;
    const finalPath = path.join(MEDIA_DIR, finalFileName);

    fs.renameSync(uploadSession.temp_path, finalPath);
    updateUploadSessionStatus(uploadId, "completed");

    const publicUrl = `/api/media/${finalFileName}`;
    const item = createGalleryItem({
      title: uploadSession.title,
      category: uploadSession.category,
      image_url: publicUrl,
      media_type: uploadSession.media_type,
      mime_type: uploadSession.mime_type,
      file_size: uploadSession.total_size,
      alt_text: String(body.alt_text || uploadSession.title),
      display_order: Number(body.display_order || 0),
      storage_path: finalPath,
      source_type: "boutique",
      caption: uploadSession.caption,
      source_website: uploadSession.source_website,
      photographer: uploadSession.photographer,
      license_info: uploadSession.license_info,
      approval_status: "approved",
      is_featured: Boolean(uploadSession.is_featured),
      is_published: body.is_published !== false,
      uploaded_by: session.username,
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to finalize upload." }, { status: 500 });
  }
}
