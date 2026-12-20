import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export function isServerlessReadOnly(): boolean {
  if (process.env.VERCEL === "1" || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return true;
  }
  try {
    fs.accessSync(process.cwd(), fs.constants.W_OK);
    return false;
  } catch {
    return true;
  }
}

export function getDataDir(): string {
  if (isServerlessReadOnly()) {
    return path.join(os.tmpdir(), "vaishakhi-data");
  }
  return path.join(process.cwd(), "data");
}

export function getTmpUploadDir(): string {
  return path.join(getDataDir(), "tmp_uploads");
}

export function getMediaDir(): string {
  if (isServerlessReadOnly()) {
    return path.join(os.tmpdir(), "vaishakhi-media");
  }
  return path.join(process.cwd(), "public", "uploads", "media");
}
