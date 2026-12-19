"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/form-state";

// Unggah satu foto. Pilih file langsung mengirim formulir, lalu input dikosongkan
// agar bisa memilih foto berikutnya.
export function GalleryUpload({ action }: { action: (prev: FormState, fd: FormData) => Promise<FormState> }) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form action={formAction} className="stack">
      <label>
        Tambah foto (JPG, PNG, atau WebP, maks 4 MB per foto)
        <input
          type="file"
          name="photo"
          accept="image/jpeg,image/png,image/webp"
          disabled={pending}
          onChange={(e) => {
            const input = e.currentTarget;
            if (!input.files?.length) return;
            input.form?.requestSubmit();
            input.value = "";
          }}
        />
      </label>
      {pending && <p className="muted small">Mengunggah foto…</p>}
      {state?.error && <p className="error">{state.error}</p>}
      {state?.ok && <p className="success">Foto ditambahkan.</p>}
    </form>
  );
}
