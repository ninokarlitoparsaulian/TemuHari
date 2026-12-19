// Validasi dan format data undangan. Dipakai bersama oleh form admin dan form tamu.

import { THEMES } from "./themes";

export const RESERVED_SLUGS = new Set([
  "admin",
  "api",
  "login",
  "logout",
  "_next",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
  "katalog",
  "demo",
]);

export type InvitationInput = {
  slug: string;
  groomName: string;
  groomParents: string;
  brideName: string;
  brideParents: string;
  eventAt: string;
  venue: string;
  address: string;
  mapsUrl: string;
  story: string;
  coverImageUrl: string;
  theme: string;
  adatTitle: string;
  adatEventAt: string;
  adatVenue: string;
  adatNote: string;
  giftInfo: string;
};

export function readInvitationForm(formData: FormData): InvitationInput {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  return {
    slug: get("slug").toLowerCase(),
    groomName: get("groomName"),
    groomParents: get("groomParents"),
    brideName: get("brideName"),
    brideParents: get("brideParents"),
    eventAt: get("eventAt"),
    venue: get("venue"),
    address: get("address"),
    mapsUrl: get("mapsUrl"),
    story: get("story"),
    coverImageUrl: get("coverImageUrl"),
    theme: get("theme") || "klasik",
    adatTitle: get("adatTitle"),
    adatEventAt: get("adatEventAt"),
    adatVenue: get("adatVenue"),
    adatNote: get("adatNote"),
    giftInfo: get("giftInfo"),
  };
}

// Mengembalikan pesan error pertama, atau null bila valid.
export function validateInvitation(input: InvitationInput): string | null {
  if (!/^[a-z0-9-]{3,60}$/.test(input.slug)) {
    return "Slug harus 3–60 karakter: huruf kecil, angka, dan tanda hubung.";
  }
  if (/--/.test(input.slug) || input.slug.startsWith("-") || input.slug.endsWith("-")) {
    return "Slug tidak boleh diawali/diakhiri tanda hubung atau mengandung dua tanda hubung berurutan.";
  }
  if (RESERVED_SLUGS.has(input.slug)) {
    return `Slug "${input.slug}" tidak boleh dipakai.`;
  }
  const required: [keyof InvitationInput, string][] = [
    ["groomName", "Nama mempelai pria"],
    ["groomParents", "Nama orang tua mempelai pria"],
    ["brideName", "Nama mempelai wanita"],
    ["brideParents", "Nama orang tua mempelai wanita"],
    ["eventAt", "Tanggal dan waktu acara"],
    ["venue", "Nama tempat"],
    ["address", "Alamat"],
  ];
  for (const [key, label] of required) {
    if (!input[key]) return `${label} wajib diisi.`;
  }
  if (!THEMES.some((t) => t.id === input.theme && t.active)) {
    return "Tema tidak tersedia.";
  }
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(input.eventAt)) {
    return "Format tanggal acara tidak valid.";
  }
  // Acara adat opsional. Jika diisi, tanggalnya harus valid.
  if (input.adatEventAt && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(input.adatEventAt)) {
    return "Format tanggal acara adat tidak valid.";
  }
  if (input.adatTitle === "" && (input.adatEventAt || input.adatVenue || input.adatNote)) {
    return "Isi nama acara adat jika ingin menampilkan acara adat.";
  }
  if (input.giftInfo.length > 500) {
    return "Info hadiah digital maksimal 500 karakter.";
  }
  if (input.mapsUrl && !/^https:\/\//.test(input.mapsUrl)) {
    return "Link Google Maps harus diawali https://";
  }
  if (input.coverImageUrl && !/^https:\/\//.test(input.coverImageUrl)) {
    return "Link foto sampul harus diawali https://";
  }
  return null;
}

// eventAt disimpan sebagai waktu lokal acara. Format dilakukan dengan timeZone "UTC"
// agar tanggal yang tampil sama persis dengan yang diisi admin, di server mana pun.
export function formatEventAt(eventAt: string): { date: string; time: string } {
  const [datePart, timePart] = eventAt.split("T");
  const [y, m, d] = datePart.split("-").map(Number);
  const [hh, mm] = timePart.split(":").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, hh, mm));
  const date = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
  const time = `${timePart} WIB`;
  return { date, time };
}

export function formatDateTime(value: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(value);
}
