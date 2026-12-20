import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createCollection, deleteCollection, updateCollection } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const category = String(body.category || title).trim();
    const description = String(body.description || "").trim();
    const image_url = String(body.image_url || "/images/about-atelier.jpg").trim();
    const highlights = Array.isArray(body.highlights)
      ? body.highlights.map((h: unknown) => String(h).trim()).filter(Boolean)
      : [];

    if (!title || !description) {
      return NextResponse.json({ error: "Title and description are required." }, { status: 400 });
    }

    const collection = createCollection({
      title,
      category,
      description,
      highlights,
      image_url,
    });
    return NextResponse.json({ collection }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid collection payload." }, { status: 400 });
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
      return NextResponse.json({ error: "Collection ID required." }, { status: 400 });
    }
    const updated = updateCollection(id, body);
    return NextResponse.json({ collection: updated });
  } catch {
    return NextResponse.json({ error: "Invalid collection update." }, { status: 400 });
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

  deleteCollection(id);
  return NextResponse.json({ ok: true });
}
