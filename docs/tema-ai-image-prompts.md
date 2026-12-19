# Metode C: Membuat tema dengan AI Image Generator

AI image generator dipakai untuk **menghasilkan aset visual saja**. Teks, tanggal, lokasi, RSVP, ucapan, dan data undangan tetap dirender oleh React dari database. Jangan minta generator menulis nama, tanggal, atau kata apa pun di dalam gambar.

## 1. Jenis aset

| Slot di `src/lib/theme-assets.ts` | Aset | Posisi di undangan |
| --- | --- | --- |
| `paperTexture` | Tekstur kertas | Seluruh latar, transparansi rendah |
| `decorBackground` | Background dekoratif | Seluruh latar |
| `batikPattern` | Pola batik | Berulang (tile), sangat tipis |
| `floralIllustration` | Ilustrasi floral | Sudut kiri atas |
| `ornamentFloral` | Ornamen bunga | Bagian bawah tengah |
| `weddingOrnament` | Ornamen wedding (bingkai/lengkung) | Atas tengah |

## 2. Spesifikasi file

- Format: **PNG transparan** untuk ornamen dan ilustrasi; **WebP** untuk tekstur dan background.
- Ornamen dan ilustrasi: 1200 × 1200 px, objek di tengah, sisa area transparan.
- Tekstur dan pola batik: 1024 × 1024 px, harus **seamless** (tepi kiri-kanan dan atas-bawah menyambung).
- Background dekoratif: 1600 × 2400 px (rasio portrait).
- Ukuran file usahakan di bawah 300 KB (ornamen) dan 500 KB (background), agar tamu dengan koneksi lemah tetap cepat.
- Nama file: `<slot>.webp` atau `<slot>.png`, disimpan di `public/theme/ai/<id-tema>/`.

## 3. Prompt dasar

Prompt dibuat dalam bahasa Inggris karena hasilnya biasanya lebih stabil. Semua prompt memakai negative prompt yang sama.

**Negative prompt (wajib):**
`text, letters, words, typography, numbers, watermark, logo, signature, people, faces, bride, groom, photo of a real person, cluttered, harsh shadows, 3d render, neon colors`

**Ornamen bunga (`ornamentFloral`):**
`Delicate botanical ornament of [sage leaves / eucalyptus / peony], watercolor style, soft [ivory / mauve / maroon] palette with muted gold accents, isolated on a transparent background, centered composition, elegant wedding invitation decoration, high detail, flat lay`

**Ilustrasi floral (`floralIllustration`):**
`Loose floral illustration corner arrangement of [roses and baby's breath / wild flowers], hand-painted watercolor, soft pastel [color], elegant and romantic, isolated on transparent background, wedding invitation art`

**Tekstur kertas (`paperTexture`):**
`Seamless handmade cotton paper texture, subtle fiber, warm [ivory / cream] tone, very low contrast, soft even lighting, top-down, tileable`

**Background dekoratif (`decorBackground`):**
`Elegant decorative background for a wedding invitation, soft gradient [color] with faint botanical line art border, empty center space for text, minimal, vertical composition`

**Pola batik (`batikPattern`):**
`Original seamless batik-inspired motif, geometric floral repeat in [gold / deep maroon] on [cream] background, traditional yet modern, low contrast, tileable pattern, flat vector-like texture`

**Ornamen wedding (`weddingOrnament`):**
`Ornate wedding arch frame made of [olive branches / leaves], thin gold line art, symmetrical, isolated on transparent background, minimalist elegant style`

## 4. Aturan kualitas

1. **Tanpa teks.** Jika hasil memuat huruf atau angka, buang dan generate ulang.
2. **Tanpa wajah atau orang nyata.** Hindari gambar yang menyerupai pasangan tertentu.
3. **Kontras rendah di area konten.** Teks harus tetap terbaca di atas aset. Cek di ponsel.
4. **Pola batik harus orisinal.** Jangan meniru motif batik tertentu yang sudah dimiliki pembatik atau perajin. Motif tradisional yang sudah umum boleh menjadi inspirasi, tetapi komposisinya dibuat baru.
5. **Periksa lisensi generator.** Pastikan syarat penggunaan komersial dari alat yang dipakai mengizinkan penjualan templat.
6. **Konsisten per tema.** Gunakan satu palet warna dan satu gaya per tema.

## 5. Cara memasang aset

1. Simpan file ke `public/theme/ai/<id-tema>/`, misalnya `public/theme/ai/klasik/paper.webp`.
2. Daftarkan di `THEME_ASSETS` pada `src/lib/theme-assets.ts`:

```ts
export const THEME_ASSETS: Record<string, ThemeAssetMap> = {
  klasik: {
    paperTexture: "/theme/ai/klasik/paper.webp",
    ornamentFloral: "/theme/ai/klasik/ornament.png",
  },
};
```

3. Jalankan `npm run typecheck` dan buka `/demo/<id-tema>` untuk memeriksa tampilan di ponsel dan desktop.

Slot yang tidak diisi diabaikan, jadi tema yang belum punya aset tetap berjalan seperti biasa.

## 6. Pengecekan sebelum rilis

- [ ] Tidak ada teks, angka, logo, atau wajah di dalam gambar.
- [ ] Teks undangan terbaca jelas di atas setiap aset (uji di layar kecil).
- [ ] Pola batik menyambung tanpa garis di tepinya.
- [ ] Ukuran file sudah dikompres (WebP) dan sesuai batas di bagian 2.
- [ ] Lisensi dan orisinalitas aset sudah diperiksa.
- [ ] `npm run typecheck` lolos.
