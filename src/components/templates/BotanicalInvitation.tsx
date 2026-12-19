import { RsvpForm, WishForm } from "@/components/GuestForms";
import { Countdown } from "@/components/Countdown";
import { submitRsvpAction, submitWishAction } from "@/app/[slug]/actions";
import { formatDateTime, formatEventAt } from "@/lib/invitation";
import type { TemplateProps } from "./index";

// Ornamen daun dibuat sebagai SVG sebaris: tidak ada file tambahan yang diunduh tamu.
function Sprig({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg className={`bt-sprig ${className ?? ""}`} viewBox="0 0 120 240" aria-hidden="true" focusable="false" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M60 236 C58 170 64 110 60 20" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M60 200 C30 186 18 160 24 132 C48 140 62 164 60 200Z" fill="currentColor" opacity=".5" />
      <path d="M60 170 C92 156 104 130 98 102 C74 110 60 134 60 170Z" fill="currentColor" opacity=".7" />
      <path d="M60 130 C34 118 26 96 32 72 C54 80 62 102 60 130Z" fill="currentColor" opacity=".45" />
      <path d="M60 96 C84 86 92 66 86 44 C66 52 58 72 60 96Z" fill="currentColor" opacity=".6" />
      <path d="M60 56 C46 44 46 26 52 14 C66 24 66 40 60 56Z" fill="currentColor" opacity=".85" />
    </svg>
  );
}

function Divider() {
  return (
    <div className="bt-divider" aria-hidden="true">
      <span />
      <svg viewBox="0 0 40 20" focusable="false"><path d="M20 10 C14 2 4 4 2 10 C8 12 14 12 20 10Z M20 10 C26 18 36 16 38 10 C32 8 26 8 20 10Z" fill="currentColor" /></svg>
      <span />
    </div>
  );
}

// Template "Botanical Romance". Menerima InvitationData yang sama dengan template lain.
// Tidak ada nama atau detail pasangan yang ditulis di sini; semuanya dari data undangan.
export function BotanicalInvitation({ inv, guestName, slug }: TemplateProps) {
  const { date, time } = formatEventAt(inv.eventAt);
  const story = (inv.story ?? "").split(/\n+/).map(line => line.trim()).filter(Boolean);
  const gift = (inv.giftInfo ?? "").split(/\n+/).map(line => line.trim()).filter(Boolean);
  const photos = inv.photos ?? [];
  const mapsUrl = inv.mapsUrl || null;

  return (
    <main className="invitation theme-botanical bt">
      <section className="bt-cover" id="undangan">
        <Sprig className="bt-sprig-cover-l" />
        <Sprig className="bt-sprig-cover-r" flip />
        <p className="bt-kicker">Dengan penuh cinta, kami mengundang Anda</p>
        <div className="bt-arch">
          {inv.coverImageUrl ? (
            // Foto dari storage eksternal, jadi tidak lewat optimasi next/image.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={inv.coverImageUrl} alt={`Sampul ${inv.groomName} dan ${inv.brideName}`} />
          ) : (
            <div className="bt-arch-empty" aria-hidden="true"><Sprig className="bt-sprig-arch" /></div>
          )}
        </div>
        <h1 className="bt-names">
          <span>{inv.groomName}</span>
          <em>&amp;</em>
          <span>{inv.brideName}</span>
        </h1>
        <p className="bt-date">{date}</p>
        {guestName && <p className="bt-to">Kepada Yth. <strong>{guestName}</strong></p>}
        <a className="bt-btn" href="#mempelai">Buka Undangan</a>
      </section>

      <section className="bt-section bt-couple" id="mempelai">
        <p className="bt-label">Mempelai</p>
        <div className="bt-couple-grid">
          <div>
            <h2>{inv.groomName}</h2>
            <p>Putra dari</p>
            <p className="bt-parents">{inv.groomParents}</p>
          </div>
          <span className="bt-amp" aria-hidden="true">&amp;</span>
          <div>
            <h2>{inv.brideName}</h2>
            <p>Putri dari</p>
            <p className="bt-parents">{inv.brideParents}</p>
          </div>
        </div>
      </section>

      <Divider />

      <section className="bt-section bt-event" aria-labelledby="bt-akad">
        <p className="bt-label">Save the Date</p>
        <h2 id="bt-akad">Akad &amp; Resepsi</h2>
        <p className="bt-big">{date}</p>
        <p className="bt-time">{time}</p>
        <p className="bt-venue">{inv.venue}</p>
        <p className="bt-muted">{inv.address}</p>
        {mapsUrl && <a className="bt-btn bt-btn-ghost" href={mapsUrl} target="_blank" rel="noreferrer">Buka di Google Maps</a>}
      </section>

      {inv.adatTitle && (
        <section className="bt-section bt-event">
          <p className="bt-label">Acara Adat</p>
          <h2>{inv.adatTitle}</h2>
          {inv.adatEventAt && (
            <>
              <p className="bt-big">{formatEventAt(inv.adatEventAt).date}</p>
              <p className="bt-time">{formatEventAt(inv.adatEventAt).time}</p>
            </>
          )}
          {inv.adatVenue && <p className="bt-venue">{inv.adatVenue}</p>}
          {inv.adatNote && <p className="bt-muted">{inv.adatNote}</p>}
        </section>
      )}

      <section className="bt-section bt-countdown">
        <Countdown targetIso={`${inv.eventAt}:00+07:00`} label="Menuju hari bahagia kami" />
      </section>

      {story.length > 0 && (
        <section className="bt-section bt-story">
          <p className="bt-label">Our Story</p>
          <h2>Cerita Kami</h2>
          <div className="bt-story-card">
            {story.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section className="bt-section">
          <p className="bt-label">Galeri</p>
          <h2>Momen Kami</h2>
          <div className="bt-gallery">
            {photos.map((photo, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <figure key={photo.id} className={index % 3 === 1 ? "bt-tall" : undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt="Foto galeri" loading="lazy" />
              </figure>
            ))}
          </div>
        </section>
      )}

      {gift.length > 0 && (
        <section className="bt-section bt-gift">
          <p className="bt-label">Hadiah Digital</p>
          <p className="bt-muted">Tanda kasih dapat disalurkan melalui:</p>
          <div className="bt-gift-box">
            {gift.map((line, index) => <p key={index}>{line}</p>)}
          </div>
        </section>
      )}

      <section className="bt-section bt-rsvp" id="rsvp">
        <p className="bt-label">Konfirmasi Kehadiran</p>
        <h2>Kami menanti kehadiran Anda</h2>
        <div className="bt-form-card">
          {slug ? (
            <RsvpForm action={submitRsvpAction.bind(null, slug)} defaultName={guestName} />
          ) : (
            <p className="bt-muted">Ini contoh tampilan. Form konfirmasi aktif pada undangan asli.</p>
          )}
        </div>
      </section>

      <section className="bt-section bt-wishes">
        <p className="bt-label">Ucapan dan Doa</p>
        <div className="bt-form-card">
          {slug ? (
            <WishForm action={submitWishAction.bind(null, slug)} defaultName={guestName} />
          ) : (
            <p className="bt-muted">Ini contoh tampilan. Form ucapan aktif pada undangan asli.</p>
          )}
          {inv.wishes.length > 0 && (
            <ul className="bt-wish-list">
              {inv.wishes.map(wish => (
                <li key={wish.id}>
                  <strong>{wish.guestName}</strong> <span className="bt-muted">· {formatDateTime(wish.createdAt)}</span>
                  <p>{wish.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <footer className="bt-footer">
        <Sprig className="bt-sprig-footer" />
        <p className="bt-monogram">{inv.groomName} <em>&amp;</em> {inv.brideName}</p>
        <small>Dibuat dengan TemuHari</small>
      </footer>
    </main>
  );
}
