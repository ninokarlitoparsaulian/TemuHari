import Link from "next/link";
import { activeThemes, formatRupiah, whatsappOrderUrl } from "@/lib/themes";

export function ThemeGrid() {
  const themes = activeThemes();
  return (
    <div className="tm-grid">
      {themes.map((t) => {
        const href = whatsappOrderUrl(t);
        return (
          <article className="tm-card" key={t.id}>
            <div className="tm-card-image" style={{ backgroundImage: `url("${t.image}")` }} role="img" aria-label={`Contoh tema ${t.name}`} />
            <div className="tm-card-info">
              <span className="tm-card-style">{t.style}</span>
              <h3>{t.name}</h3>
              <p>{t.description}</p>
            </div>
            <div className="tm-card-meta">
              <div className="tm-prices">
                <strong>{formatRupiah(t.price)}</strong>
                <del>{formatRupiah(t.originalPrice)}</del>
              </div>
              <div className="tm-card-actions">
                <Link className="tm-btn tm-btn-light tm-btn-sm" href={`/demo/${t.id}`}>
                  Lihat demo
                </Link>
                {href ? (
                  <a className="tm-btn tm-btn-dark tm-btn-sm" href={href} target="_blank" rel="noreferrer">
                    Pesan via WhatsApp
                  </a>
                ) : (
                  <span className="tm-muted">Nomor WhatsApp belum diatur</span>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
