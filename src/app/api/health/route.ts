import { NextResponse } from "next/server";
import { getCollections, isSqliteAvailable } from "@/lib/db";

export async function GET() {
  return NextResponse.json({
    ok: true,
    nodeVersion: process.version,
    vercel: Boolean(process.env.VERCEL),
    sqliteAvailable: isSqliteAvailable(),
    collectionsCount: getCollections().length,
  });
}
