"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/form-state";

type ActionFn = (prev: FormState, formData: FormData) => Promise<FormState>;

export function RsvpForm({ action, defaultName }: { action: ActionFn; defaultName: string }) {
  const [state, formAction, pending] = useActionState(action, null);

  if (state?.ok) {
    return <p className="success" role="status">Terima kasih, konfirmasi kehadiran Anda sudah kami terima.</p>;
  }

  return (
    <form action={formAction} className="stack">
      <label>
        Nama
        <input name="guestName" required maxLength={60} defaultValue={defaultName} />
      </label>
      <fieldset className="radio-row">
        <legend>Apakah Anda hadir?</legend>
        <label><input type="radio" name="attending" value="yes" defaultChecked /> Hadir</label>
        <label><input type="radio" name="attending" value="no" /> Tidak hadir</label>
      </fieldset>
      <label>
        Jumlah tamu (termasuk Anda)
        <input type="number" name="guestCount" min={1} max={10} defaultValue={1} />
      </label>
      {state?.error && <p className="error" role="alert">{state.error}</p>}
      <button type="submit" className="btn primary" disabled={pending}>
        {pending ? "Mengirim…" : "Kirim konfirmasi"}
      </button>
    </form>
  );
}

export function WishForm({ action, defaultName }: { action: ActionFn; defaultName: string }) {
  const [state, formAction, pending] = useActionState(action, null);

  if (state?.ok) {
    return <p className="success" role="status">Ucapan Anda sudah terkirim.</p>;
  }

  return (
    <form action={formAction} className="stack">
      <label>
        Nama
        <input name="guestName" required maxLength={60} defaultValue={defaultName} />
      </label>
      <label>
        Ucapan dan doa
        <textarea name="message" required maxLength={500} rows={3} />
      </label>
      {state?.error && <p className="error" role="alert">{state.error}</p>}
      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Mengirim…" : "Kirim ucapan"}
      </button>
    </form>
  );
}
