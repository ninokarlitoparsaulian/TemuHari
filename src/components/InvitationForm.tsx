"use client";

import { useActionState, useState } from "react";
import { isUploadedCover } from "@/lib/cover";
import { THEMES } from "@/lib/themes";
import type { FormState } from "@/lib/form-state";
import type { InvitationInput } from "@/lib/invitation";

const MAX_COVER_BYTES = 4 * 1024 * 1024;

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  defaults?: Partial<InvitationInput>;
  submitLabel: string;
};

export function InvitationForm({ action, defaults = {}, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, null);
  const [fileError, setFileError] = useState("");
  const v = (key: keyof InvitationInput) => defaults[key] ?? "";

  // Cek ukuran di browser agar pengguna langsung tahu, sebelum data dikirim.
  const checkFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.size > MAX_COVER_BYTES) {
      setFileError("Ukuran foto maksimal 4 MB. Pilih foto yang lebih kecil.");
      e.target.value = "";
    } else {
      setFileError("");
    }
  };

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
        <legend>Tema</legend>
        <label>
          Pilih tema
          <select name="theme" defaultValue={v("theme") || "klasik"}>
            {THEMES.filter((t) => t.active).map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </label>
        <p className="muted small">
          Lihat contoh tampilan:{" "}
          {THEMES.filter((t) => t.active).map((t, i) => (
            <span key={t.id}>
              {i > 0 && " · "}
              <a href={`/demo/${t.id}`} target="_blank" rel="noreferrer">{t.name}</a>
            </span>
          ))}
        </p>
      </fieldset>

      <fieldset>
        <legend>Hadiah digital (opsional)</legend>
        <p className="muted small">Ditampilkan sebagai bagian hadiah di undangan. Kosongkan jika tidak perlu.</p>
        <label>
          Info hadiah
          <textarea name="giftInfo" rows={3} maxLength={500} defaultValue={v("giftInfo")} placeholder={"BCA 1234567890\na.n. Naya Lestari"} />
        </label>
      </fieldset>

      <fieldset>
        <legend>Acara adat (opsional)</legend>
        <p className="muted small">Kosongkan jika tidak ada acara adat. Contoh: Mappacci, Mappanre Temme.</p>
        <label>
          Nama acara adat
          <input name="adatTitle" defaultValue={v("adatTitle")} placeholder="Mappacci" />
        </label>
        <label>
          Tanggal dan jam acara adat (WIB)
          <input type="datetime-local" name="adatEventAt" defaultValue={v("adatEventAt")} />
        </label>
        <label>
          Tempat acara adat
          <input name="adatVenue" defaultValue={v("adatVenue")} />
        </label>
        <label>
          Catatan acara adat
          <textarea name="adatNote" rows={2} defaultValue={v("adatNote")} />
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
          Foto sampul (JPG, PNG, atau WebP, maks 4 MB)
          {v("coverImageUrl") && (
            // Pratinjau dari URL yang sudah tersimpan; eslint tidak perlu next/image di sini.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={v("coverImageUrl")} alt="Foto sampul saat ini" className="cover-preview" />
          )}
          <input type="file" name="coverFile" accept="image/jpeg,image/png,image/webp" onChange={checkFile} />
          {fileError && <span className="error small">{fileError}</span>}
        </label>
        <label>
          Atau tempel link foto (opsional)
          <input
            type="url"
            name="coverImageUrl"
            defaultValue={isUploadedCover(v("coverImageUrl")) ? "" : v("coverImageUrl")}
            placeholder="https://..."
          />
          <span className="muted small">Kosongkan jika memakai foto yang diunggah. Foto unggahan dihapus bila diganti.</span>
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
