"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, makeAdminToken, requireAdmin, safeEqual } from "@/lib/auth";
import { db } from "@/lib/db";
import type { FormState } from "@/lib/form-state";
import { readInvitationForm, validateInvitation } from "@/lib/invitation";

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
  try {
    const created = await db.invitation.create({ data: input });
    id = created.id;
  } catch (err) {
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

  try {
    await db.invitation.update({ where: { id }, data: input });
  } catch (err) {
    return { error: toDbError(err) };
  }

  revalidatePath("/admin");
  revalidatePath(`/admin/${id}`);
  return { ok: true };
}

export async function deleteInvitationAction(id: string): Promise<void> {
  await requireAdmin();
  await db.invitation.delete({ where: { id } });
  revalidatePath("/admin");
  redirect("/admin");
}
