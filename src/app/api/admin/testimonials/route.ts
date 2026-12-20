import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  createTestimonial,
  deleteTestimonial,
  toggleTestimonialVerified,
} from "@/lib/db";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const customer_name = String(body.customer_name || "").trim();
    const location = String(body.location || "Visakhapatnam").trim();
    const service = String(body.service || "").trim();
    const quote = String(body.quote || "").trim();
    const rating = Number(body.rating || 5);
    const is_verified = Boolean(body.is_verified);

    if (!customer_name || !quote) {
      return NextResponse.json(
        { error: "Customer name and genuine review quote are required." },
        { status: 400 }
      );
    }

    const testimonial = createTestimonial({
      customer_name,
      location,
      service,
      rating,
      quote,
      is_verified,
    });
    return NextResponse.json({ testimonial }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid testimonial payload." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    toggleTestimonialVerified(Number(body.id), Boolean(body.is_verified));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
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

  deleteTestimonial(id);
  return NextResponse.json({ ok: true });
}
