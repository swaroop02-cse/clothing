import fs from "node:fs";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getUploadSession, updateUploadSessionStatus } from "@/lib/db";

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const uploadId = searchParams.get("upload_id") || "";
  if (!uploadId) {
    return NextResponse.json({ error: "upload_id is required." }, { status: 400 });
  }

  const uploadSession = getUploadSession(uploadId);
  if (uploadSession) {
    if (uploadSession.temp_path && fs.existsSync(uploadSession.temp_path)) {
      fs.unlinkSync(uploadSession.temp_path);
    }
    updateUploadSessionStatus(uploadId, "aborted");
  }

  return NextResponse.json({ ok: true });
}
