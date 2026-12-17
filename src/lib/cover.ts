// Modul ini aman dipakai di browser (tanpa modul Node).

// Bagian URL yang menandai foto sampul hasil unggahan ke Supabase Storage.
export const COVER_PATH_MARKER = "/storage/v1/object/public/";

export function isUploadedCover(value: string | null | undefined): boolean {
  return !!value && value.includes(COVER_PATH_MARKER);
}
