import { randomBytes } from "node:crypto";
import { COVER_PATH_MARKER } from "./cover";

// Foto sampul disimpan di Supabase Storage (bucket publik).
// Batas 4 MB: Vercel membatasi body request ke fungsi sekitar 4,5 MB.
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

function storageConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || "covers";
  if (!url || !key) {
    throw new Error("SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY belum diatur.");
  }
  return { url, key, bucket };
}

function publicUrl(name: string): string {
  const { url, bucket } = storageConfig();
  return `${url}${COVER_PATH_MARKER}${bucket}/${name}`;
}

// Hanya menghapus objek yang memang berasal dari bucket kita, bukan URL eksternal.
function objectNameFromUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const { url, bucket } = storageConfig();
  const prefix = `${url}${COVER_PATH_MARKER}${bucket}/`;
  if (!value.startsWith(prefix)) return null;
  const name = value.slice(prefix.length);
  return /^[a-f0-9]{32}\.(jpg|png|webp)$/.test(name) ? name : null;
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

const CONTENT_TYPE = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" } as const;

// Mengembalikan URL publik foto, atau melempar Error berisi pesan untuk pengguna.
export async function saveCoverImage(file: File): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Ukuran foto maksimal 4 MB.");
  }
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = detectImage(buf);
  if (!ext) {
    throw new Error("Format foto harus JPG, PNG, atau WebP.");
  }

  const { url, key, bucket } = storageConfig();
  const name = `${randomBytes(16).toString("hex")}.${ext}`;
  const res = await fetch(`${url}/storage/v1/object/${bucket}/${name}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      apikey: key,
      "Content-Type": CONTENT_TYPE[ext],
      "Cache-Control": "public, max-age=31536000, immutable",
    },
    body: buf,
  });
  if (!res.ok) {
    throw new Error(`Foto gagal diunggah ke penyimpanan (HTTP ${res.status}). Coba lagi.`);
  }
  return publicUrl(name);
}

// Menghapus foto dari storage bila URL-nya berasal dari upload kita.
export async function removeCoverImage(value: string | null | undefined): Promise<void> {
  const name = objectNameFromUrl(value);
  if (!name) return;
  const { url, key, bucket } = storageConfig();
  await fetch(`${url}/storage/v1/object/${bucket}/${name}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${key}`, apikey: key },
  }).catch(() => {});
}
