import { createClient } from "@supabase/supabase-js";
// Cliente PÚBLICO (chave publishable). Só lê o que as regras do banco (RLS) permitem.
export function supabasePublic() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
// Monta o endereço público de uma foto guardada no bucket "fotos" do Supabase Storage.
export function photoUrl(path?: string | null) {
  if (!path || !process.env.NEXT_PUBLIC_SUPABASE_URL) return null;
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/fotos/${path}`;
}
