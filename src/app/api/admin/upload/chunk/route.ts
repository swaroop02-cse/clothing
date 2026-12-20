import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getUploadSession, markUploadChunk } from "@/lib/db";
import { validateMagicBytes } from "@/lib/media-validation";

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const uploadId = searchParams.get("upload_id") || "";
  const chunkIndex = Number(searchParams.get("chunk_index"));

  if (!uploadId || Number.isNaN(chunkIndex) || chunkIndex < 0) {
    return NextResponse.json({ error: "Invalid upload_id or chunk_index." }, { status: 400 });
  }

  const uploadSession = getUploadSession(uploadId);
  if (!uploadSession || uploadSession.status !== "in_progress") {
    return NextResponse.json({ error: "Upload session not found or not active." }, { status: 404 });
  }

  if (chunkIndex >= uploadSession.total_chunks) {
    return NextResponse.json({ error: "Chunk index out of range." }, { status: 400 });
  }

  try {
    const buffer = Buffer.from(await request.arrayBuffer());
    if (buffer.length === 0 || buffer.length > uploadSession.chunk_size + 1024) {
      return NextResponse.json({ error: "Invalid chunk size." }, { status: 400 });
    }

    // Validate binary signature on first chunk
    if (chunkIndex === 0) {
      const ext = path.extname(uploadSession.file_name).toLowerCase();
      if (!validateMagicBytes(buffer, uploadSession.media_type, ext)) {
        return NextResponse.json(
          { error: "File binary signature does not match the declared image/video format." },
          { status: 400 }
        );
      }
    }

    const offset = chunkIndex * uploadSession.chunk_size;
    const fd = fs.openSync(uploadSession.temp_path, "r+");
    try {
      fs.writeSync(fd, buffer, 0, buffer.length, offset);
    } finally {
      fs.closeSync(fd);
    }

    const updated = markUploadChunk(uploadId, chunkIndex);
    return NextResponse.json({
      ok: true,
      chunk_index: chunkIndex,
      uploaded_chunks: updated?.uploaded_chunks || [],
      total_chunks: uploadSession.total_chunks,
    });
  } catch {
    return NextResponse.json({ error: "Failed to write chunk." }, { status: 500 });
  }
}
