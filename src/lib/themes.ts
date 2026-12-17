// Daftar tema undangan yang dijual. Harga adalah harga tampil (all-in) untuk masa aktif undangan.
// Pembayaran dikonfirmasi manual lewat WhatsApp, jadi tidak ada transaksi di database.

export type Theme = {
  id: string;
  name: string;
  description: string;
  price: number; // dalam rupiah
  active: boolean; // hanya tema aktif yang tampil di katalog dan bisa dipesan
};

export const THEMES: Theme[] = [
  {
    id: "klasik",
    name: "Klasik Emas",
    description: "Nuansa krem dan cokelat keemasan dengan huruf serif. Cocok untuk acara formal.",
    price: 150000,
    active: true,
  },
  {
    id: "modern",
    name: "Modern Minimal",
    description: "Latar putih bersih dengan aksen hitam dan huruf tegas. Ringkas dan elegan.",
    price: 200000,
    active: true,
  },
  {
    id: "floral",
    name: "Floral Sage",
    description: "Nuansa hijau sage lembut dengan sentuhan bunga. Cocok untuk acara outdoor.",
    price: 250000,
    active: true,
  },
];

export const DEFAULT_THEME_ID = "klasik";

export function getTheme(id: string | null | undefined): Theme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export function activeThemes(): Theme[] {
  return THEMES.filter((t) => t.active);
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

// Membuat link WhatsApp untuk memesan tema. Nomor diambil dari env NEXT_PUBLIC_WHATSAPP_NUMBER (format 62xxxx).
export function whatsappOrderUrl(theme: Theme): string | null {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  if (!number) return null;
  const text = `Halo, saya ingin memesan undangan tema "${theme.name}" (${formatRupiah(theme.price)}). Mohon info pembayarannya.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
