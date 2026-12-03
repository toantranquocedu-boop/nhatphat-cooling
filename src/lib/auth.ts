import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "np_admin_session";
const DEFAULT_DEV_PASSWORD = "nhatphat@2026";
const DEFAULT_DEV_SECRET = "nhatphat-cooling-local-dev-secret-key-2026";

function getSecret() {
  return process.env.ADMIN_SESSION_SECRET || DEFAULT_DEV_SECRET;
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || DEFAULT_DEV_PASSWORD;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
}

export function createSessionToken(): string {
  const payload = `admin:${Date.now()}`;
  const sig = sign(payload);
  return Buffer.from(`${payload}|${sig}`).toString("base64url");
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const [payload, sig] = decoded.split("|");
    if (!payload || !sig) return false;
    const expected = sign(payload);
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
