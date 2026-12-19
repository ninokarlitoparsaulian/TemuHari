import { RsvpForm, WishForm } from "@/components/GuestForms";
import { submitRsvpAction, submitWishAction } from "@/app/[slug]/actions";
import { formatDateTime, formatEventAt } from "@/lib/invitation";
import { Countdown } from "@/components/Countdown";
import type { InvitationData } from "@/components/InvitationView";
import { ThemeAssets } from "@/components/ThemeAssets";

// Tata letak khusus tema Botanik: urutan section mengikuti undangan digital dengan
// kutipan pembuka, bagian Akad dan Resepsi, galeri, cerita berbentuk timeline,
// RSVP, ucapan, penutup, dan navigasi melayang di bagian bawah.

// Waktu acara disimpan sebagai waktu lokal WIB (+07:00). Link kalender memakai durasi 4 jam.
function calendarUrl(inv: InvitationData): string {
  const start = new Date(`${inv.eventAt}:00+07:00`);
  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Pernikahan ${inv.groomName} & ${inv.brideName}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: [inv.venue, inv.address].filter(Boolean).join(", "),
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

// Cerita dipisah per paragraf (baris kosong) dan ditampilkan sebagai timeline.
function storyParts(story: string): string[] {
  return story.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
}

type Props = {
  inv: InvitationData;
  guestName: string;
  slug: string | null;
};

export function BotanikInvitation({ inv, guestName, slug }: Props) {
  const { date, time } = formatEventAt(inv.eventAt);
  const chapters = inv.story ? storyParts(inv.story) : [];

  return (
    <main className={`invitation theme-${inv.theme} bt-page`}>
      <ThemeAssets theme={inv.theme} />
      <section className="hero">
        {inv.coverImageUrl && (
          // Foto dari URL eksternal, jadi tidak lewat optimasi next/image.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={inv.coverImageUrl} alt={`Sampul ${inv.groomName} dan ${inv.brideName}`} className="cover" />
        )}
        <p className="eyebrow">The Wedding of</p>
        <h1>
          {inv.groomName} <span className="amp">&amp;</span> {inv.brideName}
        </h1>
        {guestName && <p className="to">Kepada Yth. <strong>{guestName}</strong></p>}
        <a className="btn open-btn" href="#pembuka">Buka Undangan</a>
      </section>

      <section className="card center bt-quote" id="pembuka">
        <p>
          “Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya.”
        </p>
        <p className="bt-quote-src">QS. Ar-Rum: 21</p>
      </section>

      <section className="card">
        <p className="center muted">Assalamu&apos;alaikum Wr. Wb.</p>
        <p className="center">
          Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta&apos;ala, insya Allah kami akan menyelenggarakan acara pernikahan kami.
        </p>
        <h2 className="center">{inv.brideName}</h2>
        <p className="center muted">Putri dari {inv.brideParents}</p>
        <p className="center bt-amp">&amp;</p>
        <h2 className="center">{inv.groomName}</h2>
        <p className="center muted">Putra dari {inv.groomParents}</p>
        <p className="center">Kami akan menikah, dan kami ingin Anda menjadi bagian dari hari istimewa kami!</p>
      </section>

      <section className="card center">
        <Countdown targetIso={`${inv.eventAt}:00+07:00`} label="Menuju hari bahagia kami" />
        <div className="bt-btn-row">
          <a className="btn" href={calendarUrl(inv)} target="_blank" rel="noreferrer">Save The Date</a>
        </div>
      </section>

      <section className="card center" id="akad">
        <h2>Akad Nikah</h2>
        <p className="big">{date}</p>
        <p className="big">{time}</p>
        <p><strong>{inv.venue}</strong></p>
        <p className="muted">{inv.address}</p>
        {inv.mapsUrl && (
          <a className="btn" href={inv.mapsUrl} target="_blank" rel="noreferrer">Lihat Maps</a>
        )}
      </section>

      <section className="card center">
        <h2>Resepsi</h2>
        <p className="big">{date}</p>
        <p className="big">{time}</p>
        <p><strong>{inv.venue}</strong></p>
        <p className="muted">{inv.address}</p>
        {inv.mapsUrl && (
          <a className="btn" href={inv.mapsUrl} target="_blank" rel="noreferrer">Lihat Maps</a>
        )}
      </section>

      {inv.adatTitle && (
        <section className="card center">
          <h2>{inv.adatTitle}</h2>
          {inv.adatEventAt && (
            <>
              <p className="big">{formatEventAt(inv.adatEventAt).date}</p>
              <p className="big">{formatEventAt(inv.adatEventAt).time}</p>
            </>
          )}
          {inv.adatVenue && <p><strong>{inv.adatVenue}</strong></p>}
          {inv.adatNote && <p className="muted">{inv.adatNote}</p>}
        </section>
      )}

      {inv.photos && inv.photos.length > 0 && (
        <section className="card" id="galeri">
          <h2 className="center">Gallery</h2>
          <div className="gallery-grid">
            {inv.photos.map((p) => (
              // Foto dari storage eksternal, jadi tidak lewat optimasi next/image.
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.id} src={p.url} alt="Foto galeri" loading="lazy" />
            ))}
          </div>
        </section>
      )}

      {chapters.length > 0 && (
        <section className="card">
          <h2 className="center">Love Story</h2>
          <ol className="bt-timeline">
            {chapters.map((text, i) => (
              <li key={i}>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="card" id="rsvp">
        <h2 className="center">Konfirmasi Kehadiran</h2>
        {slug ? (
          <RsvpForm action={submitRsvpAction.bind(null, slug)} defaultName={guestName} />
        ) : (
          <p className="muted center">Ini contoh tampilan. Form konfirmasi aktif pada undangan asli.</p>
        )}
      </section>

      <section className="card" id="ucapan">
        <h2 className="center">Ucapan &amp; Doa</h2>
        {slug ? (
          <WishForm action={submitWishAction.bind(null, slug)} defaultName={guestName} />
        ) : (
          <p className="muted center">Ini contoh tampilan. Form ucapan aktif pada undangan asli.</p>
        )}
        {inv.wishes.length > 0 && (
          <ul className="wish-list">
            {inv.wishes.map((w) => (
              <li key={w.id}>
                <strong>{w.guestName}</strong> <span className="muted">· {formatDateTime(w.createdAt)}</span>
                <p>{w.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card center">
        <p>Atas kehadiran dan doa restu dari Bapak/Ibu/Saudara/i sekalian, kami mengucapkan terima kasih.</p>
        <p className="muted">Wassalamu&apos;alaikum Wr. Wb.</p>
        <p className="muted">Kami yang berbahagia</p>
        <h2 className="center">{inv.brideName} &amp; {inv.groomName}</h2>
      </section>

      <footer className="muted small center">Dibuat dengan TemuHari</footer>

      <nav className="bt-nav" aria-label="Navigasi undangan">
        {inv.photos && inv.photos.length > 0 && <a href="#galeri">Galeri</a>}
        <a href="#akad">Acara</a>
        <a href="#rsvp">RSVP</a>
        <a href="#ucapan">Ucapan</a>
      </nav>
    </main>
  );
}
