import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createGalleryItem, deleteGalleryItem, updateGalleryItem } from "@/lib/db";
import { getMediaDir } from "@/lib/storage-paths";

const UPLOAD_DIR = getMediaDir();
const ALLOWED_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const title = String(formData.get("title") || "").trim();
    const category = String(formData.get("category") || "").trim();
    const caption = String(formData.get("caption") || "").trim();
    const source_website = String(formData.get("source_website") || "Vaishakhi Boutique Upload").trim();
    const photographer = String(formData.get("photographer") || "Vaishakhi Boutique").trim();
    const license_info = String(formData.get("license_info") || "Owner-Provided Boutique Asset").trim();
    const approval_status = (String(formData.get("approval_status") || "approved") as
      | "approved"
      | "pending"
      | "rejected");
    const is_featured = formData.get("is_featured") === "true" || formData.get("is_featured") === "1";

    const file = formData.get("file") as File | null;
    const imageUrlInput = String(formData.get("image_url") || "").trim();

    if (!title || !category) {
      return NextResponse.json({ error: "Title and category are required." }, { status: 400 });
    }

    let finalImageUrl = imageUrlInput;

    if (file && file.size > 0) {
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json({ error: "Image file must be under 5 MB." }, { status: 400 });
      }
      const ext = path.extname(file.name).toLowerCase() || ".jpg";
      if (!ALLOWED_EXT.has(ext)) {
        return NextResponse.json(
          { error: "Only JPG, PNG, and WebP images are supported." },
          { status: 400 }
        );
      }

      if (!fs.existsSync(UPLOAD_DIR)) {
        fs.mkdirSync(UPLOAD_DIR, { recursive: true });
      }

      const safeBase = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
        .slice(0, 40);
      const filename = `${safeBase || "gallery"}-${Date.now()}${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());
      fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);
      finalImageUrl = `/uploads/${filename}`;
    }

    if (!finalImageUrl) {
      return NextResponse.json(
        { error: "Please upload an image file or provide an image URL." },
        { status: 400 }
      );
    }

    const item = createGalleryItem({
      title,
      category,
      image_url: finalImageUrl,
      source_type: "boutique",
      caption,
      source_website,
      photographer,
      license_info,
      approval_status,
      is_featured,
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to upload gallery item." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: "Valid gallery item ID is required." }, { status: 400 });
    }
    const updated = updateGalleryItem(id, body);
    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json({ error: "Invalid gallery update payload." }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "Valid ID required." }, { status: 400 });
  }

  deleteGalleryItem(id);
  return NextResponse.json({ ok: true });
}
