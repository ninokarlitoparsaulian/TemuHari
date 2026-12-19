import { notFound } from "next/navigation";
import { InvitationView } from "@/components/InvitationView";
import { db } from "@/lib/db";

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
    include: {
      wishes: { orderBy: { createdAt: "desc" }, take: 50 },
      photos: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!inv) notFound();

  // Nama tamu dari ?to=..., hanya dipakai sebagai nilai awal form.
  const guestName = (Array.isArray(to) ? to[0] : to ?? "").slice(0, 60).trim();

  return <InvitationView inv={inv} guestName={guestName} slug={slug} />;
}
