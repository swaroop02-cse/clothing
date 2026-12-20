export const MAX_IMAGE_BYTES = 500 * 1024 * 1024; // 500 MB
export const MAX_VIDEO_BYTES = 1024 * 1024 * 1024; // 1 GB
export const DEFAULT_CHUNK_SIZE = 4 * 1024 * 1024; // 4 MB chunks

export const ALLOWED_IMAGE_MIME = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

export const ALLOWED_VIDEO_MIME = new Set([
  "video/mp4",
  "video/quicktime",
  "video/webm",
]);

export const ALLOWED_IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
export const ALLOWED_VIDEO_EXT = new Set([".mp4", ".mov", ".webm"]);

export function detectMediaTypeFromExtAndMime(
  ext: string,
  mime: string
): "image" | "video" | null {
  const lowerExt = ext.toLowerCase();
  const lowerMime = mime.toLowerCase();

  if (ALLOWED_IMAGE_EXT.has(lowerExt) && (!lowerMime || ALLOWED_IMAGE_MIME.has(lowerMime))) {
    return "image";
  }
  if (ALLOWED_VIDEO_EXT.has(lowerExt) && (!lowerMime || ALLOWED_VIDEO_MIME.has(lowerMime))) {
    return "video";
  }
  return null;
}

/**
 * Validates actual binary file signature (magic bytes) from the first chunk.
 */
export function validateMagicBytes(
  buffer: Buffer,
  mediaType: "image" | "video",
  ext: string
): boolean {
  if (buffer.length < 12) return false;
  const lowerExt = ext.toLowerCase();

  if (mediaType === "image") {
    // JPEG: FF D8 FF
    if (lowerExt === ".jpg" || lowerExt === ".jpeg") {
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    }
    // PNG: 89 50 4E 47 0D 0A 1A 0A
    if (lowerExt === ".png") {
      return (
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47
      );
    }
    // WEBP: RIFF....WEBP
    if (lowerExt === ".webp") {
      return (
        buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
        buffer.subarray(8, 12).toString("ascii") === "WEBP"
      );
    }
    return false;
  }

  // Video signatures
  if (lowerExt === ".mp4" || lowerExt === ".mov") {
    const atom = buffer.subarray(4, 8).toString("ascii");
    return (
      atom === "ftyp" ||
      atom === "moov" ||
      atom === "mdat" ||
      atom === "wide" ||
      atom === "free"
    );
  }
  if (lowerExt === ".webm") {
    return (
      buffer[0] === 0x1a &&
      buffer[1] === 0x45 &&
      buffer[2] === 0xdf &&
      buffer[3] === 0xa3
    );
  }
  return false;
}

export function sanitizeBaseName(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 48) || "media"
  );
}
