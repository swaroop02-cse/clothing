import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createService, deleteService, updateService } from "@/lib/db";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const category = body.category as "stitching" | "maggam" | "materials";
    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    const badge = String(body.badge || "").trim();

    if (!["stitching", "maggam", "materials"].includes(category) || !title || !description) {
      return NextResponse.json({ error: "Category, title, and description are required." }, { status: 400 });
    }

    const service = createService({ category, title, description, badge });
    return NextResponse.json({ service }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid service payload." }, { status: 400 });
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
      return NextResponse.json({ error: "Service ID required." }, { status: 400 });
    }
    const updated = updateService(id, body);
    return NextResponse.json({ service: updated });
  } catch {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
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

  deleteService(id);
  return NextResponse.json({ ok: true });
}
