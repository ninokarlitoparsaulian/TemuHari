"use client";

type Props = { action: () => Promise<void> };

export function ConfirmDeleteButton({ action }: Props) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm("Hapus undangan ini beserta seluruh RSVP dan ucapannya?")) {
          e.preventDefault();
        }
      }}
    >
      <button type="submit" className="btn danger">Hapus undangan</button>
    </form>
  );
}
