# TemuHari

Undangan pernikahan digital: aplikasi Next.js dengan database Postgres dan penyimpanan foto di Supabase. Siap di-deploy ke Vercel.

## Fitur

- **Halaman undangan** di alamat sendiri, misalnya `/rina-dan-budi`.
- **Nama tamu** lewat parameter URL: `/rina-dan-budi?to=Pak%20Hendra` menampilkan "Kepada Yth. Pak Hendra".
- **Foto sampul** diunggah dari panel admin (JPG, PNG, atau WebP, maks 4 MB). Isi file diperiksa, bukan hanya ekstensinya.
- **Konfirmasi kehadiran (RSVP)** dan **ucapan/doa** dari tamu.
- **Admin** di `/admin`: buat, ubah, dan hapus undangan; lihat rekap RSVP dan ucapan.

## Layanan yang dipakai

| Bagian | Layanan | Catatan |
| --- | --- | --- |
| Aplikasi | Vercel (Hobby) | Build otomatis dari repo GitHub |
| Database | Supabase Postgres | Free tier |
| Foto sampul | Supabase Storage | Bucket publik `covers` |

## 1. Siapkan Supabase

1. Buat project baru di https://supabase.com. Simpan password database.
2. Buka **Connect** (tombol di atas dashboard) untuk mengambil dua string koneksi:
   - **Transaction pooler** (port `6543`) untuk `DATABASE_URL`. Tambahkan `?pgbouncer=true` di akhir.
   - **Session pooler** (port `5432`) untuk `DIRECT_URL`.
3. Buat bucket untuk foto. Buka **SQL Editor**, lalu jalankan:

   ```sql
   insert into storage.buckets (id, name, public)
   values ('covers', 'covers', true)
   on conflict (id) do nothing;
   ```

4. Buka **Project Settings → API**, dan salin:
   - **Project URL** untuk `SUPABASE_URL`.
   - **service_role** key untuk `SUPABASE_SERVICE_ROLE_KEY`. Ini rahasia: jangan dibagikan dan jangan diberi awalan `NEXT_PUBLIC_`.

Tabel database dibuat dari folder `prisma/migrations/` (`0001_init`). Migrasi ini sudah diterapkan ke project `temuhari`. Untuk perubahan skema di masa depan, terapkan migrasi baru lewat Supabase SQL Editor atau `npx prisma migrate deploy` dari komputer yang punya `DIRECT_URL`. Build Vercel sengaja tidak menjalankan migrasi.

## 2. Deploy ke Vercel

1. Pastikan repo ini sudah ada di GitHub.
2. Di https://vercel.com, pilih **Add New → Project**, lalu impor repo `TemuHari`.
3. Framework akan terdeteksi sebagai Next.js. Biarkan pengaturan build default.
4. Di **Environment Variables**, isi:

   | Nama | Isi |
   | --- | --- |
   | `DATABASE_URL` | Transaction pooler dari Supabase (port 6543, dengan `?pgbouncer=true`) |
   | `DIRECT_URL` | Session pooler dari Supabase (port 5432) |
   | `SUPABASE_URL` | Project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | service_role key |
   | `SUPABASE_STORAGE_BUCKET` | `covers` |
   | `DEMO_IMAGE_BASE_URL` | (opsional) URL publik bucket R2 untuk foto demo `demo-<tema>.jpg` |
   | `ADMIN_PASSWORD` | Password untuk masuk ke `/admin` |
   | `SESSION_SECRET` | String acak panjang. Buat dengan `openssl rand -hex 32` |

5. Klik **Deploy**. Build Vercel membuat client Prisma lalu membangun aplikasi.
6. Buka `https://nama-proyek.vercel.app/admin` dan masuk dengan `ADMIN_PASSWORD`.

Untuk domain sendiri, tambahkan lewat **Settings → Domains** di Vercel.

### Memperbarui aplikasi

Setiap `git push` ke branch `main` akan men-deploy ulang otomatis. Migrasi skema tidak dijalankan otomatis, lihat bagian Supabase di atas.

## Jalankan di komputer sendiri

Yang dibutuhkan: Node.js 22 atau lebih baru.

```bash
cp .env.example .env     # lalu isi nilainya
npm install
npx prisma migrate deploy
npm run dev
```

Buka `http://localhost:3000/admin`.

## Docker (opsional)

`Dockerfile` dan `docker-compose.yml` tetap tersedia, misalnya untuk VPS. Keduanya membaca nilai dari `.env` yang sama, sehingga database dan foto tetap di Supabase.

```bash
docker compose up -d --build
```

Untuk tunnel Cloudflare dari komputer sendiri, lihat [CLOUDFLARE.md](CLOUDFLARE.md).

## Cara pakai singkat

1. Masuk ke `/admin`, lalu isi form **Buat undangan**. Slug hanya boleh huruf kecil, angka, dan tanda hubung.
2. Bagikan tautan `https://domain-anda/slug-undangan?to=Nama%20Tamu` ke tamu.
3. Pantau RSVP dan ucapan di halaman detail undangan.

## Struktur singkat

```
prisma/schema.prisma        model Invitation, Rsvp, Wish
prisma/migrations/          migrasi database (dijalankan saat deploy)
src/app/admin/              panel admin (login, daftar, ubah, hapus)
src/app/[slug]/             halaman undangan tamu + server action RSVP dan ucapan
src/lib/auth.ts             login admin dengan cookie bertanda tangan HMAC
src/lib/uploads.ts          validasi dan unggah foto ke Supabase Storage
src/lib/invitation.ts       validasi dan format tanggal
```

## Catatan keamanan

- Ganti `ADMIN_PASSWORD` dan `SESSION_SECRET` sebelum membagikan situs.
- Mengganti `SESSION_SECRET` otomatis membatalkan semua sesi login.
- `SUPABASE_SERVICE_ROLE_KEY` hanya boleh ada di server. Jangan commit file `.env`.
- Tidak ada pembatasan laju (rate limit). Jika situs ramai, tambahkan di Vercel Firewall atau Cloudflare.
- Foto sampul diunggah lewat server dan batasnya 4 MB, karena Vercel membatasi ukuran request sekitar 4,5 MB.
