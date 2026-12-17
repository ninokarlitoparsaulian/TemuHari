"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/form-state";
import type { InvitationInput } from "@/lib/invitation";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaults?: Partial<InvitationInput>;
  submitLabel: string;
};

export function InvitationForm({ action, defaults = {}, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, null);
  const v = (key: keyof InvitationInput) => defaults[key] ?? "";

  return (
    <form action={formAction} className="form-grid">
      <label>
        Slug (alamat undangan)
        <div className="slug-input">
          <span>/</span>
          <input name="slug" required pattern="[a-z0-9\-]{3,60}" title="3–60 karakter: huruf kecil, angka, tanda hubung" defaultValue={v("slug")} placeholder="rina-dan-budi" />
        </div>
      </label>

      <fieldset>
        <legend>Mempelai pria</legend>
        <label>
          Nama
          <input name="groomName" required defaultValue={v("groomName")} />
        </label>
        <label>
          Nama orang tua
          <input name="groomParents" required defaultValue={v("groomParents")} placeholder="Bapak X & Ibu Y" />
        </label>
      </fieldset>

      <fieldset>
        <legend>Mempelai wanita</legend>
        <label>
          Nama
          <input name="brideName" required defaultValue={v("brideName")} />
        </label>
        <label>
          Nama orang tua
          <input name="brideParents" required defaultValue={v("brideParents")} placeholder="Bapak Z & Ibu W" />
        </label>
      </fieldset>

      <fieldset>
        <legend>Acara</legend>
        <label>
          Tanggal dan jam (WIB)
          <input type="datetime-local" name="eventAt" required defaultValue={v("eventAt")} />
        </label>
        <label>
          Nama tempat
          <input name="venue" required defaultValue={v("venue")} />
        </label>
        <label>
          Alamat lengkap
          <textarea name="address" required rows={2} defaultValue={v("address")} />
        </label>
        <label>
          Link Google Maps (opsional)
          <input type="url" name="mapsUrl" defaultValue={v("mapsUrl")} placeholder="https://maps.app.goo.gl/..." />
        </label>
      </fieldset>

      <fieldset>
        <legend>Tambahan (opsional)</legend>
        <label>
          Cerita singkat
          <textarea name="story" rows={3} defaultValue={v("story")} />
        </label>
        <label>
          Link foto sampul
          <input type="url" name="coverImageUrl" defaultValue={v("coverImageUrl")} placeholder="https://..." />
        </label>
      </fieldset>

      {state?.error && <p className="error" role="alert">{state.error}</p>}
      {state?.ok && <p className="success" role="status">Perubahan tersimpan.</p>}

      <button type="submit" className="btn primary" disabled={pending}>
        {pending ? "Menyimpan…" : submitLabel}
      </button>
    </form>
  );
}
