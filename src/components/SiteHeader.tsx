import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="tm-announce">
      Pesan undangan digitalmu dengan mudah lewat WhatsApp <span>Lihat katalog →</span>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="tm-nav">
      <Link className="tm-brand" href="/">
        <span className="tm-brand-mark">t.</span>
        <span>
          temuhari<span className="tm-brand-dot">.</span>
        </span>
      </Link>
      <nav className="tm-links">
        <Link href="/#koleksi">Koleksi</Link>
        <Link href="/#cara-kerja">Cara pesan</Link>
        <Link href="/#keunggulan">Keunggulan</Link>
      </nav>
      <div className="tm-nav-actions">
        <Link className="tm-login" href="/admin/login">Admin</Link>
        <Link className="tm-btn tm-btn-dark tm-btn-sm" href="/katalog">Lihat katalog</Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="tm-footer">
      <Link className="tm-brand" href="/">
        <span className="tm-brand-mark">t.</span>
        <span>
          temuhari<span className="tm-brand-dot">.</span>
        </span>
      </Link>
      <span>© 2026 TemuHari. Dibuat untuk setiap cerita.</span>
      <div>
        <Link href="/katalog">Katalog</Link>
        <Link href="/#cara-kerja">Cara pesan</Link>
      </div>
    </footer>
  );
}
