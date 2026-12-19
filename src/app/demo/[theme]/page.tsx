import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InvitationView } from "@/components/InvitationView";
import { demoInvitation, getDemoTheme } from "@/lib/demo";
import { activeThemes, formatRupiah, whatsappOrderUrl } from "@/lib/themes";

export const dynamicParams = false;

export function generateStaticParams() {
  return activeThemes().map((t) => ({ theme: t.id }));
}

type Props = { params: Promise<{ theme: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { theme } = await params;
  const t = getDemoTheme(theme);
  if (!t) return { title: "Demo tidak ditemukan" };
  return { title: `Demo ${t.name} · TemuHari` };
}

export default async function DemoPage({ params }: Props) {
  const { theme } = await params;
  const t = getDemoTheme(theme);
  if (!t) notFound();

  const href = whatsappOrderUrl(t);

  return (
    <>
      <div className="demo-bar">
        <Link href="/katalog">← Katalog</Link>
        <span>
          Demo tema <strong>{t.name}</strong> · {formatRupiah(t.price)}
        </span>
        {href ? (
          <a className="demo-bar-cta" href={href} target="_blank" rel="noreferrer">Pesan via WhatsApp</a>
        ) : (
          <span />
        )}
      </div>
      <InvitationView inv={demoInvitation(t)} guestName="Tamu Undangan" slug={null} />
    </>
  );
}
