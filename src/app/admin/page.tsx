import Link from "next/link";
import { logoutAction, createInvitationAction } from "./actions";
import { InvitationForm } from "@/components/InvitationForm";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatDateTime } from "@/lib/invitation";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireAdmin();

  const invitations = await db.invitation.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { rsvps: true, wishes: true } } },
  });

  return (
    <main>
      <header className="topbar">
        <h1>Undangan</h1>
        <form action={logoutAction}>
          <button type="submit" className="btn">Keluar</button>
        </form>
      </header>

      <section className="card">
        <h2>Daftar undangan ({invitations.length})</h2>
        {invitations.length === 0 ? (
          <p className="muted">Belum ada undangan. Buat yang pertama di bawah.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Pasangan</th>
                <th>Slug</th>
                <th>RSVP</th>
                <th>Ucapan</th>
                <th>Dibuat</th>
              </tr>
            </thead>
            <tbody>
              {invitations.map((inv) => (
                <tr key={inv.id}>
                  <td>
                    <Link href={`/admin/${inv.id}`}>
                      {inv.groomName} &amp; {inv.brideName}
                    </Link>
                  </td>
                  <td>
                    <a href={`/${inv.slug}`} target="_blank" rel="noreferrer">/{inv.slug}</a>
                  </td>
                  <td>{inv._count.rsvps}</td>
                  <td>{inv._count.wishes}</td>
                  <td>{formatDateTime(inv.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="card">
        <h2>Buat undangan baru</h2>
        <InvitationForm action={createInvitationAction} submitLabel="Buat undangan" />
      </section>
    </main>
  );
}
