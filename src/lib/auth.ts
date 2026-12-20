import crypto from "node:crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE = "vb_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET environment variable must be set in production.");
  }
  return "dev-only-vaishakhi-boutique-fallback-secret";
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

export function verifyAdminCredentials(identifier: string, password: string): boolean {
  const expectedUser = (process.env.ADMIN_USERNAME || "admin").toLowerCase();
  const expectedEmail = (process.env.ADMIN_EMAIL || "admin@vaishakhiboutique.com").toLowerCase();
  const expectedPass = process.env.ADMIN_PASSWORD || "Vaishakhi@2026!";

  const normalized = identifier.trim().toLowerCase();
  const userMatch =
    crypto.timingSafeEqual(sha256Buffer(normalized), sha256Buffer(expectedUser)) ||
    crypto.timingSafeEqual(sha256Buffer(normalized), sha256Buffer(expectedEmail));
  const passMatch = crypto.timingSafeEqual(
    sha256Buffer(password),
    sha256Buffer(expectedPass)
  );

  return userMatch && passMatch;
}

export interface AdminSession {
  username: string;
  role: "admin";
  exp: number;
}

export function createSessionToken(username: string): string {
  const payload: AdminSession = {
    username,
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as AdminSession;
    if (!parsed.username || typeof parsed.exp !== "number") return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export async function setAdminSessionCookie(username: string): Promise<void> {
  const cookieStore = await cookies();
  const token = createSessionToken(username);
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
