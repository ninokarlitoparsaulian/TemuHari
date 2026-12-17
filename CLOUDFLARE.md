# Menjalankan TemuHari lewat Cloudflare Tunnel

Cara ini menjalankan TemuHari di komputer sendiri dan membuatnya bisa diakses dari internet dengan HTTPS, tanpa membuka port di router. Gratis, tetapi komputer harus menyala dan terhubung internet terus-menerus.

Yang dibutuhkan:
- Docker (Docker Desktop di Windows/macOS, atau Docker Engine di Linux).
- Akun Cloudflare gratis.
- Domain yang dikelola di Cloudflare (untuk alamat tetap).

## 1. Jalankan aplikasi

```bash
cp .env.example .env
```

Isi `ADMIN_PASSWORD` dan `SESSION_SECRET` di `.env`. Lalu:

```bash
docker compose up -d --build
```

Cek `http://localhost:3000/admin` berjalan.

## 2. Buat tunnel di Cloudflare

1. Buka https://one.dash.cloudflare.com dan pilih akunmu. Jika diminta, pilih paket Free.
2. Masuk ke **Networks → Tunnels → Create a tunnel**.
3. Pilih **Cloudflared**, beri nama (misalnya `temuhari`), lalu klik **Save tunnel**.
4. Di halaman instalasi, pilih Docker. Salin **token** yang muncul (teks panjang setelah `--token`). Token hanya perlu disalin, tidak perlu menjalankan perintah yang ditampilkan.

## 3. Isi token di `.env`

Tambahkan baris berikut ke `.env`:

```
TUNNEL_TOKEN=token-yang-tadi-disalin
```

## 4. Tambahkan alamat (public hostname)

Di halaman tunnel, buka tab **Public Hostname → Add a public hostname**:

- **Subdomain:** misalnya `undangan`
- **Domain:** pilih domainmu
- **Service Type:** `HTTP`
- **URL:** `temuhari:3000`

`temuhari` adalah nama service aplikasi di Docker Compose, jadi alamat ini hanya bisa dipakai di dalam jaringan Docker. Jangan isi `localhost`, karena di dalam container itu berarti container tunnel sendiri.

## 5. Jalankan tunnel

```bash
docker compose --profile tunnel up -d
```

Buka `https://undangan.domainkamu.com/admin`. Jika belum bisa diakses, tunggu sekitar satu menit lalu cek status tunnel di dashboard (harus **Healthy**).

Untuk menghentikan:

```bash
docker compose --profile tunnel down
```

## Catatan

- **Komputer harus menyala.** Jika mati atau tidur, situs tidak bisa diakses.
- **Data.** Database dan foto ada di Supabase, bukan di komputer ini, jadi tidak perlu cadangan volume. Pastikan `.env` berisi nilai Supabase.
- **Tanpa domain.** Untuk uji coba cepat, jalankan `cloudflared tunnel --url http://localhost:3000` di komputer (perlu install cloudflared). Alamatnya acak dan berubah setiap kali dijalankan.
- **Ketentuan layanan.** Cek ketentuan dan batas paket gratis Cloudflare di situs resminya sebelum dipakai untuk acara besar.
