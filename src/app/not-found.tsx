import Link from "next/link";

export default function NotFound() {
  return (
    <main className="narrow center">
      <h1>Undangan tidak ditemukan</h1>
      <p className="muted">Periksa kembali alamat yang Anda buka.</p>
      <p>
        <Link href="/">Kembali ke beranda</Link>
      </p>
    </main>
  );
}
