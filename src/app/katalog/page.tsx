import { AnnouncementBar, SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { ThemeGrid } from "@/components/ThemeGrid";

export const dynamic = "force-static";

export default function KatalogPage() {
  return (
    <div className="tm">
      <AnnouncementBar />
      <SiteHeader />
      <section className="tm-section tm-katalog-head">
        <div className="tm-eyebrow"><span className="tm-eyebrow-line" /> KATALOG TEMA</div>
        <h1>Katalog <em>undangan.</em></h1>
        <p>Pilih tema, lalu klik <strong>Pesan via WhatsApp</strong>. Pembayaran dikonfirmasi lewat WhatsApp.</p>
      </section>
      <section className="tm-section tm-katalog-grid">
        <ThemeGrid />
      </section>
      <SiteFooter />
    </div>
  );
}
