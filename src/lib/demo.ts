// Data contoh untuk halaman demo tema. Teks ada di kode (tidak bisa diubah tamu).
// Foto sampul demo bisa diganti tanpa deploy: upload ke bucket R2 publik dengan nama
// demo-<id tema>.jpg (contoh: demo-klasik.jpg), lalu isi DEMO_IMAGE_BASE_URL dengan
// URL publik bucket, misalnya https://pub-xxxx.r2.dev (tanpa garis miring di akhir).
// Jika belum diisi, foto dari Unsplash di katalog yang dipakai.
import type { InvitationData } from "@/components/InvitationView";
import { THEMES, type Theme } from "@/lib/themes";

const SAMPLE = {
  groomName: "Rafi",
  brideName: "Naya",
  groomParents: "Bapak Hendra & Ibu Sari",
  brideParents: "Bapak Yusuf & Ibu Lestari",
  eventAt: "2027-04-18T09:00",
  venue: "Gedung Serba Guna Melati",
  address: "Jl. Melati No. 12, Jakarta Selatan",
  mapsUrl: null,
  adatTitle: "Mappacci",
  adatEventAt: "2027-04-17T19:00",
  adatVenue: "Rumah keluarga mempelai wanita",
  adatNote: "Malam pacar dan doa bersama sebelum akad.",
  giftInfo: "BCA 1234567890\na.n. Naya Lestari",
  story: "Kami bertemu di sebuah toko buku pada suatu sore hujan. Dari obrolan kecil itu, perjalanan kami dimulai. Dengan restu keluarga, kami melangkah ke jenjang berikutnya.",
};

const SAMPLE_WISHES: InvitationData["wishes"] = [
  { id: "w1", guestName: "Dita", message: "Selamat menempuh hidup baru, semoga selalu bahagia!", createdAt: new Date("2027-01-10T08:00:00Z") },
  { id: "w2", guestName: "Bima", message: "Barakallah untuk kalian berdua. Sampai jumpa di hari bahagia!", createdAt: new Date("2027-01-12T10:30:00Z") },
];

export function getDemoTheme(id: string): Theme | undefined {
  return THEMES.find((t) => t.id === id && t.active);
}

function demoCoverUrl(theme: Theme): string {
  const base = (process.env.DEMO_IMAGE_BASE_URL || "").replace(/\/+$/, "");
  return base ? `${base}/demo-${theme.id}.jpg` : theme.image;
}

export function demoInvitation(theme: Theme): InvitationData {
  return { ...SAMPLE, coverImageUrl: demoCoverUrl(theme), theme: theme.id, wishes: SAMPLE_WISHES };
}
