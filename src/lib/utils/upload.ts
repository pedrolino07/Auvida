import { supabaseAdmin } from "@/lib/database/supabase-server";
// Envia uma foto para a pasta "fotos". Confere o tipo REAL do arquivo (não confia no nome nem no tipo informado).
export async function uploadPhoto(file: File, folder: string): Promise<string> {
  if (file.size > 5 * 1024 * 1024) throw new Error("Foto muito grande (máximo 5 MB).");
  const b = Buffer.from(await file.arrayBuffer());
  let ext = "", type = "";
  if (b[0] === 0xff && b[1] === 0xd8) { ext = "jpg"; type = "image/jpeg"; }
  else if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) { ext = "png"; type = "image/png"; }
  else if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") { ext = "webp"; type = "image/webp"; }
  else throw new Error("Formato não aceito. Use JPG, PNG ou WebP.");
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabaseAdmin().storage.from("fotos").upload(path, b, { contentType: type, upsert: false, cacheControl: "31536000" });
  if (error) throw new Error("Não foi possível enviar a foto.");
  return path;
}
export async function removePhoto(path?: string | null) {
  if (path) await supabaseAdmin().storage.from("fotos").remove([path]).catch(() => {});
}
