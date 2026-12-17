import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_COOKIE = "temuhari_admin";

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET belum diatur (minimal 16 karakter). Lihat .env.example.");
  }
  return secret;
}

// Token cookie = HMAC dari konstanta, ditandatangani dengan SESSION_SECRET.
// Mengganti SESSION_SECRET otomatis membatalkan semua sesi login.
export function makeAdminToken(): string {
  return createHmac("sha256", getSecret()).update("temuhari-admin-v1").digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return false;
  return safeEqual(token, makeAdminToken());
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}
