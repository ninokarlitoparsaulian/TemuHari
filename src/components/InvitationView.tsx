import { RsvpForm, WishForm } from "@/components/GuestForms";
import { submitRsvpAction, submitWishAction } from "@/app/[slug]/actions";
import { formatDateTime, formatEventAt } from "@/lib/invitation";
import { Countdown } from "@/components/Countdown";
import { TEMPLATE_RENDERERS } from "@/components/templates";
import { BotanikInvitation } from "@/components/BotanikInvitation";
import { ThemeAssets } from "@/components/ThemeAssets";

export type InvitationData = {
  groomName: string;
  brideName: string;
  groomParents: string;
  brideParents: string;
  eventAt: string;
  venue: string;
  address: string;
  mapsUrl: string | null;
  story: string | null;
  coverImageUrl: string | null;
  theme: string;
  adatTitle?: string | null;
  adatEventAt?: string | null;
  adatVenue?: string | null;
  adatNote?: string | null;
  wishes: { id: string; guestName: string; message: string; createdAt: Date }[];
  photos?: { id: string; url: string }[];
  giftInfo?: string | null;
};

type Props = {
  inv: InvitationData;
  guestName: string;
  // Slug undangan asli. Kosong (null) berarti halaman demo: form RSVP dan ucapan dinonaktifkan.
  slug: string | null;
};

export function InvitationView({ inv, guestName, slug }: Props) {
  // Tema dengan layout khusus dirender lewat registry template.
  const CustomTemplate = TEMPLATE_RENDERERS[inv.theme];
  if (CustomTemplate) return <CustomTemplate inv={inv} guestName={guestName} slug={slug} />;
  if (inv.theme === "botanik") {
    return <BotanikInvitation inv={inv} guestName={guestName} slug={slug} />;
  }

  const { date, time } = formatEventAt(inv.eventAt);

  return (
    <main className={`invitation theme-${inv.theme}`}>
      <ThemeAssets theme={inv.theme} />
      <section className="hero">
        {inv.coverImageUrl && (
          // Foto dari URL eksternal, jadi tidak lewat optimasi next/image.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={inv.coverImageUrl} alt={`Sampul ${inv.groomName} dan ${inv.brideName}`} className="cover" />
        )}
        <p className="eyebrow">Undangan Pernikahan</p>
        <h1>
          {inv.groomName} <span className="amp">&amp;</span> {inv.brideName}
        </h1>
        {guestName && <p className="to">Kepada Yth. <strong>{guestName}</strong></p>}
        <a className="btn open-btn" href="#isi">Buka Undangan</a>
      </section>

      <section className="card center">
        <p className="muted">Putra dari {inv.groomParents}</p>
        <p className="muted">Putri dari {inv.brideParents}</p>
      </section>

      <section className="card center" id="isi">
        <h2>Akad &amp; Resepsi</h2>
        <p className="big">{date}</p>
        <p className="big">{time}</p>
        <p><strong>{inv.venue}</strong></p>
        <p className="muted">{inv.address}</p>
        {inv.mapsUrl && (
          <a className="btn" href={inv.mapsUrl} target="_blank" rel="noreferrer">Buka di Google Maps</a>
        )}
      </section>

      {inv.photos && inv.photos.length > 0 && (
        <section className="card">
          <h2>Galeri</h2>
          <div className="gallery-grid">
            {inv.photos.map((p) => (
              // Foto dari storage eksternal, jadi tidak lewat optimasi next/image.
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.id} src={p.url} alt="Foto galeri" loading="lazy" />
            ))}
          </div>
        </section>
      )}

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

      <section className="card center">
        <Countdown targetIso={`${inv.eventAt}:00+07:00`} label="Menuju hari bahagia kami" />
      </section>

      {inv.story && (
        <section className="card">
          <h2>Cerita Kami</h2>
          <p className="story">{inv.story}</p>
        </section>
      )}

      <section className="card">
        <h2>Konfirmasi Kehadiran</h2>
        {slug ? (
          <RsvpForm action={submitRsvpAction.bind(null, slug)} defaultName={guestName} />
        ) : (
          <p className="muted">Ini contoh tampilan. Form konfirmasi aktif pada undangan asli.</p>
        )}
      </section>

      <section className="card">
        <h2>Ucapan dan Doa</h2>
        {slug ? (
          <WishForm action={submitWishAction.bind(null, slug)} defaultName={guestName} />
        ) : (
          <p className="muted">Ini contoh tampilan. Form ucapan aktif pada undangan asli.</p>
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

      <footer className="muted small">Dibuat dengan TemuHari</footer>
    </main>
  );
}
