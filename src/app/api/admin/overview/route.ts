import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  getAppointments,
  getBusinessSettings,
  getCollections,
  getEnquiries,
  getGalleryItems,
  getServices,
  getTestimonials,
  updateAppointmentStatus,
  updateBusinessSettings,
  updateEnquiryStatus,
} from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    appointments: getAppointments(),
    enquiries: getEnquiries(),
    collections: getCollections(true),
    services: getServices(true),
    gallery: getGalleryItems(true),
    testimonials: getTestimonials(false),
    settings: getBusinessSettings(),
  });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (body.type === "appointment_status") {
      const updated = updateAppointmentStatus(Number(body.id), body.status);
      return NextResponse.json({ appointment: updated });
    }

    if (body.type === "enquiry_status") {
      updateEnquiryStatus(Number(body.id), body.status);
      return NextResponse.json({ ok: true });
    }

    if (body.type === "business_settings") {
      const settings = updateBusinessSettings(body.settings || {});
      return NextResponse.json({ settings });
    }

    return NextResponse.json({ error: "Unsupported update type." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }
}
