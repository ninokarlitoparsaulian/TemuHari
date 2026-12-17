"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/form-state";

const MAX_NAME = 60;
const MAX_WISH = 500;
const MAX_GUESTS = 10;

function clean(value: FormDataEntryValue | null, max: number): string {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

async function findBySlug(slug: string) {
  return db.invitation.findUnique({ where: { slug }, select: { id: true } });
}

export async function submitRsvpAction(slug: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const inv = await findBySlug(slug);
  if (!inv) return { error: "Undangan tidak ditemukan." };

  const guestName = clean(formData.get("guestName"), MAX_NAME);
  const attending = formData.get("attending") === "yes";
  const guestCountRaw = Number(formData.get("guestCount") ?? 1);

  if (!guestName) return { error: "Nama wajib diisi." };
  if (attending && (!Number.isInteger(guestCountRaw) || guestCountRaw < 1 || guestCountRaw > MAX_GUESTS)) {
    return { error: `Jumlah tamu harus 1–${MAX_GUESTS} orang.` };
  }

  await db.rsvp.create({
    data: {
      invitationId: inv.id,
      guestName,
      attending,
      guestCount: attending ? guestCountRaw : 0,
    },
  });

  revalidatePath(`/${slug}`);
  return { ok: true };
}

export async function submitWishAction(slug: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const inv = await findBySlug(slug);
  if (!inv) return { error: "Undangan tidak ditemukan." };

  const guestName = clean(formData.get("guestName"), MAX_NAME);
  const message = String(formData.get("message") ?? "").trim().slice(0, MAX_WISH);

  if (!guestName) return { error: "Nama wajib diisi." };
  if (!message) return { error: "Ucapan tidak boleh kosong." };

  await db.wish.create({ data: { invitationId: inv.id, guestName, message } });

  revalidatePath(`/${slug}`);
  return { ok: true };
}
