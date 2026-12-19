// Daftar tema undangan yang dijual. Harga adalah harga tampil (all-in) untuk masa aktif undangan.
// Pembayaran dikonfirmasi manual lewat WhatsApp, jadi tidak ada transaksi di database.

export type Theme = {
  id: string;
  name: string;
  style: string; // label singkat di kartu
  description: string;
  image: string; // foto contoh untuk kartu katalog
  price: number; // harga diskon yang dibayar, dalam rupiah
  originalPrice: number; // harga coret (sebelum diskon), dalam rupiah
  active: boolean; // hanya tema aktif yang tampil di katalog dan bisa dipesan
};

const PRICE = 75000;
const ORIGINAL_PRICE = 100000;

// Nomor WhatsApp pemesanan. Bisa diganti lewat NEXT_PUBLIC_WHATSAPP_NUMBER.
const DEFAULT_WHATSAPP_NUMBER = "6282387537226";

export const THEMES: Theme[] = [
  {
    id: "klasik",
    name: "Klasik Emas",
    style: "Klasik · Elegan",
    description: "Nuansa krem dan cokelat keemasan dengan huruf serif. Cocok untuk acara formal.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
    price: PRICE,
    originalPrice: ORIGINAL_PRICE,
    active: true,
  },
  {
    id: "modern",
    name: "Modern Minimal",
    style: "Modern · Clean",
    description: "Latar putih bersih dengan aksen hitam dan huruf tegas. Ringkas dan elegan.",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
    price: PRICE,
    originalPrice: ORIGINAL_PRICE,
    active: true,
  },
  {
    id: "floral",
    name: "Floral Sage",
    style: "Botanical · Soft",
    description: "Nuansa hijau sage lembut dengan sentuhan bunga. Cocok untuk acara outdoor.",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1000&q=85",
    price: PRICE,
    originalPrice: ORIGINAL_PRICE,
    active: true,
  },
  {
    id: "maroon",
    name: "Royal Marun",
    style: "Tradisional · Mewah",
    description: "Nuansa marun dan rose dengan bingkai emas dan huruf kaligrafi. Cocok untuk akad dan resepsi adat.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
    price: PRICE,
    originalPrice: ORIGINAL_PRICE,
    active: true,
  },
  {
    id: "bugis",
    name: "Bugis Lipa Sabbe",
    style: "Adat Bugis · Elegan",
    description: "Merah marun dengan motif belah ketupat emas khas kain lipa' sabbe. Cocok untuk akad dan resepsi adat Bugis.",
    image: "/theme/bugis-cover.svg",
    price: PRICE,
    originalPrice: ORIGINAL_PRICE,
    active: true,
  },
  {
    id: "botanical",
    name: "Botanical Romance",
    style: "Botanikal · Romantis",
    description: "Nuansa ivory dan sage dengan ornamen daun, foto dalam bingkai lengkung, dan tata letak editorial yang lembut.",
    image: "/theme/botanical-cover.svg",
    price: PRICE,
    originalPrice: ORIGINAL_PRICE,
    active: true,
  },
  {
    id: "ivory-garden",
    name: "Ivory Garden",
    style: "Botanikal · Ivory",
    description: "Nuansa ivory dengan ornamen daun sage, bunga blush dan mauve, bingkai lengkung emas, serta tekstur kertas lembut.",
    image: "/theme/ai/ivory-garden/cover.png",
    price: PRICE,
    originalPrice: ORIGINAL_PRICE,
    active: true,
  },
  {
    id: "botanik",
    name: "Botanik Ornamen",
    style: "Tradisional · Botanical",
    description: "Nuansa mauve lembut dengan daun sage dan bingkai oval emas. Cocok untuk akad dan resepsi di gedung atau outdoor.",
    image: "/theme/botanik-cover.svg",
    price: PRICE,
    originalPrice: ORIGINAL_PRICE,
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

// Link WhatsApp untuk memesan tema, berisi nama tema dan harga diskon.
export function whatsappOrderUrl(theme: Theme): string | null {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, "");
  if (!number) return null;
  const text = `Halo, saya ingin memesan undangan tema "${theme.name}" (${formatRupiah(theme.price)}). Mohon info pembayarannya.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
