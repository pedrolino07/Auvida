"use client";
import { useState } from "react";
// Campo de foto. Antes de enviar, reduz a imagem (máx. 1600 px) e remove dados ocultos como a localização do celular.
export function PhotoInput({ name = "photo", currentUrl }: { name?: string; currentUrl?: string | null }) {
  const [preview, setPreview] = useState<string | null>(currentUrl ?? null);
  const [msg, setMsg] = useState("");
  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget; const file = input.files?.[0];
    if (!file) return;
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas");
      c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
      c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
      const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.85));
      if (!blob) throw new Error();
      const dt = new DataTransfer(); dt.items.add(new File([blob], "foto.jpg", { type: "image/jpeg" }));
      input.files = dt.files; setPreview(URL.createObjectURL(blob)); setMsg("");
    } catch { setMsg("Não consegui ler essa imagem. Use JPG, PNG ou WebP."); input.value = ""; }
  }
  return (
    <div>
      {preview && <img src={preview} alt="Prévia" className="mb-2 h-40 rounded-xl object-cover" />}
      <input type="file" name={name} accept="image/jpeg,image/png,image/webp" onChange={onChange} className="text-sm" />
      {msg && <p className="mt-1 text-sm text-terracota" role="alert">{msg}</p>}
      <p className="mt-1 text-xs opacity-60">Use somente fotos que você tem autorização para publicar.</p>
    </div>
  );
}
