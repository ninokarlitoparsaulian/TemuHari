# TemuHari

Undangan pernikahan digital yang sederhana: satu aplikasi Next.js, satu database SQLite, dan satu perintah untuk menjalankannya.

## Fitur

- **Halaman undangan** di alamat sendiri, misalnya `/rina-dan-budi`.
- **Nama tamu** lewat parameter URL: `/rina-dan-budi?to=Pak%20Hendra` menampilkan "Kepada Yth. Pak Hendra".
- **Foto sampul** diunggah langsung dari panel admin (JPG, PNG, atau WebP, maks 5 MB). Isi sebenarnya diperiksa, bukan hanya ekstensinya.
- **Konfirmasi kehadiran (RSVP)** dan **ucapan/doa** dari tamu.
- **Admin** di `/admin`: buat, ubah, dan hapus undangan; lihat rekap RSVP dan ucapan.
- Tidak perlu layanan lain (tanpa Postgres, Redis, atau MinIO).

Batasan yang disengaja: foto sampul hanya satu per undangan, admin hanya satu password, dan aplikasi berjalan sebagai satu instance.

## Deploy cepat dengan Docker (VPS)

Yang dibutuhkan: VPS dengan Docker dan Docker Compose v2.

```bash
git clone https://github.com/ninokarlitoparsaulian/temuhari.git
cd temuhari
cp .env.example .env
```

Buka `.env` lalu isi:

- `ADMIN_PASSWORD`: password untuk masuk ke `/admin`.
- `SESSION_SECRET`: string acak panjang. Buat dengan `openssl rand -hex 32`.

Jalankan:

```bash
docker compose up -d --build
```

Aplikasi berjalan di port `3000`. Buka `http://IP-VPS:3000/admin` untuk mulai.

Database dan foto unggahan (`/data/uploads`) tersimpan di volume Docker `temuhari-data`, jadi tetap ada saat container dibuat ulang.

Jika memakai reverse proxy, naikkan batas ukuran body. Contoh Nginx: `client_max_body_size 6m;`.

### Pasang domain dan HTTPS (disarankan)

Gunakan reverse proxy. Contoh dengan Caddy (HTTPS otomatis):

```caddy
undangan.contoh.com {
    reverse_proxy localhost:3000
}
```

Setelah itu, buka `https://undangan.contoh.com/admin`.

### Memperbarui aplikasi

```bash
cd temuhari
git pull --ff-only
docker compose up -d --build
```

Saat container start, tabel database dibuat atau disesuaikan otomatis (`prisma db push`). Data yang sudah ada tidak dihapus.

### Cadangan data

```bash
docker compose stop
docker run --rm -v temuhari_temuhari-data:/data -v "$PWD":/backup alpine \
  tar czf /backup/temuhari-backup.tar.gz -C /data .
docker compose start
```

## Jalankan di komputer sendiri (tanpa Docker)

Yang dibutuhkan: Node.js 22 atau lebih baru.

```bash
cp .env.example .env
npm install
npm run db:push
npm run dev
```

Buka `http://localhost:3000/admin`.

## Cara pakai singkat

1. Masuk ke `/admin`, lalu isi form **Buat undangan**. Slug hanya boleh huruf kecil, angka, dan tanda hubung.
2. Bagikan tautan `https://domain-anda/slug-undangan?to=Nama%20Tamu` ke tamu.
3. Pantau RSVP dan ucapan di halaman detail undangan.

## Struktur singkat

```
prisma/schema.prisma     model Invitation, Rsvp, Wish
src/app/admin/           panel admin (login, daftar, ubah, hapus)
src/app/[slug]/          halaman undangan tamu + server action RSVP dan ucapan
src/lib/auth.ts          login admin dengan cookie bertanda tangan HMAC
src/lib/invitation.ts    validasi dan format tanggal
src/lib/uploads.ts       simpan dan validasi foto sampul (cek magic bytes)
src/app/media/[name]/    menyajikan foto unggahan
Dockerfile, docker-compose.yml
```

## Catatan keamanan

- Ganti `ADMIN_PASSWORD` dan `SESSION_SECRET` sebelum membuka situs ke publik.
- Mengganti `SESSION_SECRET` otomatis membatalkan semua sesi login.
- Jangan commit file `.env`.
- Form RSVP dan ucapan dibatasi panjang inputnya di server. Belum ada pembatasan laju (rate limit); jika situs ramai, tambahkan di reverse proxy.
