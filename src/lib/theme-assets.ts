// Registry aset visual tema yang dihasilkan AI (ornamen, tekstur kertas, ilustrasi, pola batik, dll).
// Aset hanya dekorasi: teks, tanggal, RSVP, dan ucapan tetap dirender oleh React.
//
// Cara pakai:
// 1. Simpan file hasil generate di public/theme/ai/<id-tema>/ (PNG transparan atau WebP).
// 2. Daftarkan path-nya di bawah pada slot yang sesuai.
// 3. Slot yang tidak diisi diabaikan, jadi tema tetap berjalan tanpa aset.
// Panduan prompt dan spesifikasi ada di docs/tema-ai-image-prompts.md.

export const THEME_ASSET_SLOTS = [
  "paperTexture", // tekstur kertas, menutupi seluruh latar (dibuat semi transparan)
  "decorBackground", // background dekoratif besar, menutupi seluruh latar
  "batikPattern", // pola batik berulang (tile)
  "floralIllustration", // ilustrasi bunga di sudut atas
  "ornamentFloral", // ornamen bunga di bagian bawah
  "weddingOrnament", // ornamen wedding di bagian atas tengah (mis. bingkai atau lengkung)
] as const;

export type ThemeAssetSlot = (typeof THEME_ASSET_SLOTS)[number];

export type ThemeAssetMap = Partial<Record<ThemeAssetSlot, string>>;

// Kunci = id tema di THEMES (src/lib/themes.ts). Isi path setelah file aset tersedia.
// Contoh: klasik: { paperTexture: "/theme/ai/klasik/paper.webp" },
export const THEME_ASSETS: Record<string, ThemeAssetMap> = {
  "ivory-garden": {
    paperTexture: "/theme/ai/ivory-garden/paperTexture.png",
    decorBackground: "/theme/ai/ivory-garden/decorBackground.png",
    batikPattern: "/theme/ai/ivory-garden/batikPattern.png",
    floralIllustration: "/theme/ai/ivory-garden/floralIllustration.png",
    ornamentFloral: "/theme/ai/ivory-garden/ornamentFloral.png",
    weddingOrnament: "/theme/ai/ivory-garden/weddingOrnament.png",
  },
};

export function themeAssetLayers(themeId: string | null | undefined): { slot: ThemeAssetSlot; src: string }[] {
  const assets = (themeId && THEME_ASSETS[themeId]) || {};
  return THEME_ASSET_SLOTS.flatMap((slot) => {
    const src = assets[slot];
    return src ? [{ slot, src }] : [];
  });
}
