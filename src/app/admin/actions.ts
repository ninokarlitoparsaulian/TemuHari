"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, makeAdminToken, requireAdmin, safeEqual } from "@/lib/auth";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/form-state";
import { readInvitationForm, validateInvitation } from "@/lib/invitation";
import { isUploadedCover } from "@/lib/cover";
import { removeCoverImage, saveCoverImage } from "@/lib/uploads";

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD ?? "";
  if (!expected || !safeEqual(password, expected)) {
    return { error: "Password salah." };
  }

  const jar = await cookies();
  jar.set(ADMIN_COOKIE, makeAdminToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 hari
  });
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

// Foto baru (jika ada) diprioritaskan; jika tidak, pakai link URL dari form, atau foto lama bila link dikosongkan
// tanpa perubahan. Tidak ada file baru dan link kosong berarti sampul dihapus.
async function resolveCover(
  formData: FormData,
  urlValue: string,
  previous: string | null,
): Promise<{ url: string | null } | { error: string }> {
  const file = formData.get("coverFile");
  if (file instanceof File && file.size > 0) {
    try {
      return { url: await saveCoverImage(file) };
    } catch (err) {
      return { error: (err as Error).message };
    }
  }
  if (urlValue) return { url: urlValue };
  // Link kosong dan tidak ada foto baru: pertahankan foto unggahan yang sudah ada.
  if (isUploadedCover(previous)) return { url: previous };
  return { url: null };
}

function toDbError(err: unknown): string {
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
    return "Slug sudah dipakai undangan lain. Pilih slug yang berbeda.";
  }
  throw err;
}

export async function createInvitationAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const input = readInvitationForm(formData);
  const error = validateInvitation(input);
  if (error) return { error };

  let id: string;
  const cover = await resolveCover(formData, input.coverImageUrl, null);
  if ("error" in cover) return { error: cover.error };

  try {
    const created = await db.invitation.create({ data: { ...input, coverImageUrl: cover.url } });
    id = created.id;
  } catch (err) {
    await removeCoverImage(cover.url);
    return { error: toDbError(err) };
  }

  revalidatePath("/admin");
  redirect(`/admin/${id}`);
}

export async function updateInvitationAction(id: string, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const input = readInvitationForm(formData);
  const error = validateInvitation(input);
  if (error) return { error };

  const existing = await db.invitation.findUnique({ where: { id }, select: { coverImageUrl: true } });
  const cover = await resolveCover(formData, input.coverImageUrl, existing?.coverImageUrl ?? null);
  if ("error" in cover) return { error: cover.error };

  try {
    await db.invitation.update({ where: { id }, data: { ...input, coverImageUrl: cover.url } });
  } catch (err) {
    await removeCoverImage(cover.url);
    return { error: toDbError(err) };
  }

  // Foto lama dihapus hanya setelah data baru tersimpan.
  if (existing?.coverImageUrl !== cover.url) {
    await removeCoverImage(existing?.coverImageUrl);
  }

  revalidatePath("/admin");
  revalidatePath(`/admin/${id}`);
  return { ok: true };
}

// Galeri: satu foto per permintaan agar tetap di bawah batas body Vercel.
const MAX_PHOTOS = 12;

export async function addPhotoAction(invitationId: string, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const file = formData.get("photo");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Pilih foto terlebih dahulu." };
  }
  const inv = await db.invitation.findUnique({
    where: { id: invitationId },
    select: { slug: true, _count: { select: { photos: true } } },
  });
  if (!inv) return { error: "Undangan tidak ditemukan." };
  if (inv._count.photos >= MAX_PHOTOS) {
    return { error: `Galeri maksimal ${MAX_PHOTOS} foto.` };
  }

  let url: string;
  try {
    url = await saveCoverImage(file);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Foto gagal diunggah." };
  }
  try {
    await db.photo.create({ data: { invitationId, url } });
  } catch {
    await removeCoverImage(url);
    return { error: "Foto gagal disimpan. Coba lagi." };
  }

  revalidatePath(`/admin/${invitationId}`);
  revalidatePath(`/${inv.slug}`);
  return { ok: true };
}

export async function deletePhotoAction(photoId: string): Promise<void> {
  await requireAdmin();
  const photo = await db.photo.findUnique({
    where: { id: photoId },
    select: { url: true, invitation: { select: { id: true, slug: true } } },
  });
  if (!photo) return;
  await db.photo.delete({ where: { id: photoId } });
  await removeCoverImage(photo.url);
  revalidatePath(`/admin/${photo.invitation.id}`);
  revalidatePath(`/${photo.invitation.slug}`);
}

export async function deleteInvitationAction(id: string): Promise<void> {
  await requireAdmin();
  const existing = await db.invitation.findUnique({ where: { id }, select: { coverImageUrl: true } });
  await db.invitation.delete({ where: { id } });
  await removeCoverImage(existing?.coverImageUrl);
  revalidatePath("/admin");
  redirect("/admin");
}
