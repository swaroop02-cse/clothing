import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getGooglePlacesStatus, syncGooglePlacesData } from "@/lib/google-places";
import { updateBusinessSettings } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(getGooglePlacesStatus());
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const placeId = typeof body.place_id === "string" ? body.place_id.trim() : undefined;

    if (typeof placeId === "string") {
      updateBusinessSettings({ google_place_id: placeId });
    }

    if (body.refresh) {
      const result = await syncGooglePlacesData(placeId);
      return NextResponse.json(result);
    }

    return NextResponse.json(getGooglePlacesStatus());
  } catch {
    return NextResponse.json({ error: "Invalid Google Places configuration request." }, { status: 400 });
  }
}
