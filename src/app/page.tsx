import Link from "next/link";

export default function HomePage() {
  return (
    <main className="narrow center">
      <h1>TemuHari</h1>
      <p className="muted">Undangan pernikahan digital. Setiap undangan memiliki alamat sendiri, misalnya <code>/rina-dan-budi</code>.</p>
      <p>
        <Link className="btn" href="/katalog">Lihat katalog tema</Link>{" "}
        <Link className="btn" href="/admin">Masuk admin</Link>
      </p>
    </main>
  );
}
