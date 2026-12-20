import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json({ error: "Google Maps API key not configured." }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name") || "";
  const maxWidthPx = Math.min(1600, Math.max(200, Number(searchParams.get("maxWidthPx") || 1000)));

  // Strict validation: must match Google Places API (New) photo resource name
  if (!/^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/.test(name)) {
    return NextResponse.json({ error: "Invalid photo resource name." }, { status: 400 });
  }

  const mediaUrl = `https://places.googleapis.com/v1/${name}/media?maxWidthPx=${maxWidthPx}&key=${encodeURIComponent(
    apiKey
  )}`;

  try {
    const res = await fetch(mediaUrl, { cache: "force-cache" });
    if (!res.ok) {
      return NextResponse.json({ error: "Unable to load Google Place photo." }, { status: res.status });
    }

    const contentType = res.headers.get("content-type") || "image/jpeg";
    const buffer = await res.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to proxy Google Place photo." }, { status: 502 });
  }
}
