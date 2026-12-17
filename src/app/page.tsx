import Link from "next/link";
import { AnnouncementBar, SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { ThemeGrid } from "@/components/ThemeGrid";

export default function HomePage() {
  return (
    <div className="tm">
      <AnnouncementBar />
      <SiteHeader />

      <section className="tm-hero">
        <div className="tm-hero-copy">
          <div className="tm-eyebrow"><span className="tm-eyebrow-line" /> UNDANGAN DIGITAL PERNIKAHAN</div>
          <h1>Setiap kisah cinta<br />layak punya <em>cerita.</em></h1>
          <p className="tm-lead">
            Pilih desain undangan, isi detail acara, lalu bagikan link-nya ke tamu. Pemesanan dan pembayaran dilakukan lewat WhatsApp.
          </p>
          <div className="tm-hero-actions">
            <Link className="tm-btn tm-btn-dark" href="/#koleksi">Temukan desainmu →</Link>
            <Link className="tm-text-link" href="/#cara-kerja">Lihat cara pesan</Link>
          </div>
        </div>
        <div className="tm-hero-visual">
          <div className="tm-hero-image">
            <div className="tm-hero-overlay">
              <span>THE WEDDING OF</span>
              <strong>Mempelai & Mempelai</strong>
              <i>Save the date</i>
            </div>
          </div>
          <div className="tm-floating-note">
            <strong>Dibuat untuk kisahmu</strong>
            <small>Personal, unik, berkesan.</small>
          </div>
        </div>
      </section>

      <section className="tm-trust" id="keunggulan">
        <div>Desain responsif di semua layar</div>
        <div>Mudah dipersonalisasi</div>
        <div>Link siap dibagikan ke tamu</div>
        <div>Pembayaran lewat WhatsApp</div>
      </section>

      <section className="tm-section" id="koleksi">
        <div className="tm-section-heading">
          <div>
            <div className="tm-eyebrow"><span className="tm-eyebrow-line" /> THE COLLECTION</div>
            <h2>Temukan yang <em>paling kamu.</em></h2>
            <p>Desain pilihan untuk cerita yang tidak akan sama.</p>
          </div>
        </div>
        <ThemeGrid />
      </section>

      <section className="tm-section tm-steps-section" id="cara-kerja">
        <div className="tm-eyebrow"><span className="tm-eyebrow-line" /> SIMPLE, JUST LIKE THAT</div>
        <h2>Dari inspirasi<br />jadi <em>perayaan.</em></h2>
        <div className="tm-steps">
          <div className="tm-step"><span>01</span><div><strong>Pilih desain favorit</strong><p>Temukan tema yang paling mewakili gayamu.</p></div></div>
          <div className="tm-step"><span>02</span><div><strong>Pesan lewat WhatsApp</strong><p>Klik tombol pesan, lalu konfirmasi pembayaran dengan kami.</p></div></div>
          <div className="tm-step"><span>03</span><div><strong>Undangan dibuat untukmu</strong><p>Kami isi detail acara dan kirim link undangan siap dibagikan.</p></div></div>
        </div>
        <Link className="tm-btn tm-btn-dark" href="/#koleksi">Mulai perjalananmu →</Link>
      </section>

      <section className="tm-closing">
        <div className="tm-eyebrow"><span className="tm-eyebrow-line" /> YOUR STORY STARTS HERE</div>
        <h2>Momen spesialmu,<br /><em>layak dirayakan.</em></h2>
        <p>Mulai dengan desain yang tepat. Sisanya, biarkan cinta yang bercerita.</p>
        <Link className="tm-btn tm-btn-light" href="/#koleksi">Temukan undanganmu →</Link>
      </section>

      <SiteFooter />
    </div>
  );
}
