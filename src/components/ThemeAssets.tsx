import { themeAssetLayers } from "@/lib/theme-assets";

// Lapisan dekorasi visual di belakang konten undangan. Tidak membawa teks atau data,
// dan tidak menerima interaksi. Mengembalikan null jika tema belum punya aset.
export function ThemeAssets({ theme }: { theme: string | null | undefined }) {
  const layers = themeAssetLayers(theme);
  if (layers.length === 0) return null;
  return (
    <div className="theme-ai-layers" aria-hidden="true">
      {layers.map(({ slot, src }) => (
        <div key={slot} className={`tal tal-${slot}`} style={{ backgroundImage: `url("${src}")` }} />
      ))}
    </div>
  );
}
