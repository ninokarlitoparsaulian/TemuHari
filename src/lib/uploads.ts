import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// Foto disimpan di disk. Di Docker, folder ini berada di volume /data.
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const NAME_RE = /^[a-f0-9]{32}\.(jpg|png|webp)$/;
const MIME: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export function uploadDir(): string {
  return process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
}

export function mimeFor(name: string): string | null {
  if (!NAME_RE.test(name)) return null;
  return MIME[name.slice(name.lastIndexOf(".") + 1)] ?? null;
}

export function filePath(name: string): string {
  return path.join(uploadDir(), name);
}

// Memeriksa isi file (magic bytes), bukan hanya nama atau MIME dari browser.
function detectImage(buf: Buffer): "jpg" | "png" | "webp" | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length >= 8 && buf.subarray(0, 8).equals(png)) return "png";
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

// Mengembalikan URL publik (/media/<nama>) atau melempar Error berisi pesan untuk pengguna.
export async function saveCoverImage(file: File): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Ukuran foto maksimal 5 MB.");
  }
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = detectImage(buf);
  if (!ext) {
    throw new Error("Format foto harus JPG, PNG, atau WebP.");
  }
  const name = `${randomBytes(16).toString("hex")}.${ext}`;
  await mkdir(uploadDir(), { recursive: true });
  await writeFile(filePath(name), buf, { flag: "wx" });
  return `/media/${name}`;
}

// Menghapus file lokal bila URL-nya berasal dari upload. URL eksternal dibiarkan.
export async function removeCoverImage(url: string | null | undefined): Promise<void> {
  if (!url) return;
  const name = url.replace(/^\/media\//, "");
  if (!url.startsWith("/media/") || !NAME_RE.test(name)) return;
  await unlink(filePath(name)).catch(() => {});
}
