import Link from "next/link";
import { notFound } from "next/navigation";
import { addPhotoAction, deleteInvitationAction, deletePhotoAction, updateInvitationAction } from "../actions";
import { GalleryUpload } from "@/components/GalleryUpload";
import { ConfirmDeleteButton } from "@/components/ConfirmDeleteButton";
import { InvitationForm } from "@/components/InvitationForm";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDateTime } from "@/lib/invitation";

export const dynamic = "force-dynamic";

export default async function AdminInvitationPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  const inv = await db.invitation.findUnique({
    where: { id },
    include: {
      rsvps: { orderBy: { createdAt: "desc" } },
      wishes: { orderBy: { createdAt: "desc" } },
      photos: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!inv) notFound();

  const attending = inv.rsvps.filter((r) => r.attending);
  const totalGuests = attending.reduce((sum, r) => sum + r.guestCount, 0);
  const notAttending = inv.rsvps.length - attending.length;

  return (
    <main>
      <p>
        <Link href="/admin">← Kembali ke daftar</Link>
      </p>
      <h1>
        {inv.groomName} &amp; {inv.brideName}
      </h1>
      <p>
        Halaman tamu:{" "}
        <a href={`/${inv.slug}`} target="_blank" rel="noreferrer">/{inv.slug}</a>
        {" · "}
        <a href={`/demo/${inv.theme}`} target="_blank" rel="noreferrer">Lihat demo tema</a>
      </p>

      <section className="stats">
        <div className="card stat">
          <span className="muted">Hadir</span>
          <strong>{attending.length}</strong>
        </div>
        <div className="card stat">
          <span className="muted">Total tamu hadir</span>
          <strong>{totalGuests}</strong>
        </div>
        <div className="card stat">
          <span className="muted">Tidak hadir</span>
          <strong>{notAttending}</strong>
        </div>
        <div className="card stat">
          <span className="muted">Ucapan</span>
          <strong>{inv.wishes.length}</strong>
        </div>
      </section>

      <section className="card">
        <h2>RSVP</h2>
        {inv.rsvps.length === 0 ? (
          <p className="muted">Belum ada RSVP.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nama</th>
                <th>Kehadiran</th>
                <th>Jumlah</th>
                <th>Waktu</th>
              </tr>
            </thead>
            <tbody>
              {inv.rsvps.map((r) => (
                <tr key={r.id}>
                  <td>{r.guestName}</td>
                  <td>{r.attending ? "Hadir" : "Tidak hadir"}</td>
                  <td>{r.attending ? r.guestCount : 0}</td>
                  <td>{formatDateTime(r.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="card">
        <h2>Ucapan</h2>
        {inv.wishes.length === 0 ? (
          <p className="muted">Belum ada ucapan.</p>
        ) : (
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

      <section className="card">
        <h2>Ubah undangan</h2>
        <InvitationForm
          action={updateInvitationAction.bind(null, inv.id)}
          submitLabel="Simpan perubahan"
          defaults={{
            slug: inv.slug,
            groomName: inv.groomName,
            groomParents: inv.groomParents,
            brideName: inv.brideName,
            brideParents: inv.brideParents,
            eventAt: inv.eventAt,
            venue: inv.venue,
            address: inv.address,
            mapsUrl: inv.mapsUrl ?? "",
            story: inv.story ?? "",
            coverImageUrl: inv.coverImageUrl ?? "",
            theme: inv.theme,
            adatTitle: inv.adatTitle ?? "",
            adatEventAt: inv.adatEventAt ?? "",
            adatVenue: inv.adatVenue ?? "",
            adatNote: inv.adatNote ?? "",
            giftInfo: inv.giftInfo ?? "",
          }}
        />
      </section>

      <section className="card">
        <h2>Galeri foto ({inv.photos.length}/12)</h2>
        <p className="muted small">Foto tampil sebagai galeri di undangan. Boleh dikosongkan.</p>
        {inv.photos.length > 0 && (
          <div className="photo-admin-grid">
            {inv.photos.map((p) => (
              <figure key={p.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt="Foto galeri" />
                <form action={deletePhotoAction.bind(null, p.id)}>
                  <button type="submit" className="btn danger">Hapus</button>
                </form>
              </figure>
            ))}
          </div>
        )}
        {inv.photos.length < 12 ? (
          <GalleryUpload action={addPhotoAction.bind(null, inv.id)} />
        ) : (
          <p className="muted small">Galeri sudah penuh (maksimal 12 foto). Hapus foto untuk menambah.</p>
        )}
      </section>

      <section className="card danger-zone">
        <h2>Hapus undangan</h2>
        <p className="muted">Semua RSVP dan ucapan untuk undangan ini ikut terhapus.</p>
        <ConfirmDeleteButton action={deleteInvitationAction.bind(null, inv.id)} />
      </section>
    </main>
  );
}
