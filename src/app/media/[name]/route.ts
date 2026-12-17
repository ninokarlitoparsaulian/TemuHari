import { readFile } from "node:fs/promises";
import { filePath, mimeFor } from "@/lib/uploads";

// Menyajikan foto yang diunggah admin. Nama file dibatasi pola acak 32 heks + ekstensi.
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const type = mimeFor(name);
  if (!type) return new Response("Not found", { status: 404 });

  try {
    const data = await readFile(filePath(name));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
