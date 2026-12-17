import Link from "next/link";
import { activeThemes, formatRupiah, whatsappOrderUrl } from "@/lib/themes";

export const dynamic = "force-static";

export default function KatalogPage() {
  const themes = activeThemes();
  return (
    <main>
      <p>
        <Link href="/">← Beranda</Link>
      </p>
      <h1>Katalog Tema Undangan</h1>
      <p className="muted">
        Pilih tema, lalu klik <strong>Pesan via WhatsApp</strong>. Pembayaran dikonfirmasi lewat WhatsApp. Setelah
        pembayaran diterima, undangan kamu dibuat dan link-nya dikirim.
      </p>

      <section className="catalog">
        {themes.map((t) => {
          const href = whatsappOrderUrl(t);
          return (
            <article key={t.id} className={`card theme-preview theme-${t.id}`}>
              <div className="swatch" aria-hidden="true" />
              <h2>{t.name}</h2>
              <p className="muted">{t.description}</p>
              <p className="price">
                <s className="muted">{formatRupiah(t.originalPrice)}</s>{" "}
                <strong className="big">{formatRupiah(t.price)}</strong>
              </p>
              {href ? (
                <a className="btn primary" href={href} target="_blank" rel="noreferrer">
                  Pesan via WhatsApp
                </a>
              ) : (
                <p className="error small">Nomor WhatsApp belum diatur.</p>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
}
