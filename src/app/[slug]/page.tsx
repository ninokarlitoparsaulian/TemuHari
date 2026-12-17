import { notFound } from "next/navigation";
import { submitRsvpAction, submitWishAction } from "./actions";
import { RsvpForm, WishForm } from "@/components/GuestForms";
import { db } from "@/lib/db";
import { formatDateTime, formatEventAt } from "@/lib/invitation";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string | string[] }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const inv = await db.invitation.findUnique({
    where: { slug },
    select: { groomName: true, brideName: true },
  });
  if (!inv) return { title: "Undangan tidak ditemukan" };
  return { title: `Undangan ${inv.groomName} & ${inv.brideName}` };
}

export default async function InvitationPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { to } = await searchParams;

  const inv = await db.invitation.findUnique({
    where: { slug },
    include: { wishes: { orderBy: { createdAt: "desc" }, take: 50 } },
  });
  if (!inv) notFound();

  // Nama tamu dari ?to=..., hanya dipakai sebagai nilai awal form.
  const guestName = (Array.isArray(to) ? to[0] : to ?? "").slice(0, 60).trim();
  const { date, time } = formatEventAt(inv.eventAt);
  const mapsUrl = inv.mapsUrl || null;

  return (
    <main className={`invitation theme-${inv.theme}`}>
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
      </section>

      <section className="card center">
        <p className="muted">Putra dari {inv.groomParents}</p>
        <p className="muted">Putri dari {inv.brideParents}</p>
      </section>

      <section className="card center">
        <h2>Akad &amp; Resepsi</h2>
        <p className="big">{date}</p>
        <p className="big">{time}</p>
        <p><strong>{inv.venue}</strong></p>
        <p className="muted">{inv.address}</p>
        {mapsUrl && (
          <a className="btn" href={mapsUrl} target="_blank" rel="noreferrer">Buka di Google Maps</a>
        )}
      </section>

      {inv.story && (
        <section className="card">
          <h2>Cerita Kami</h2>
          <p className="story">{inv.story}</p>
        </section>
      )}

      <section className="card">
        <h2>Konfirmasi Kehadiran</h2>
        <RsvpForm action={submitRsvpAction.bind(null, slug)} defaultName={guestName} />
      </section>

      <section className="card">
        <h2>Ucapan dan Doa</h2>
        <WishForm action={submitWishAction.bind(null, slug)} defaultName={guestName} />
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
