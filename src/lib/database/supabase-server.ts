import { createClient } from "@supabase/supabase-js";
// Cliente com chave SECRETA. Use SOMENTE em código de servidor (rotas /api e páginas /admin).
export function supabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase não configurado: veja .env.example");
  return createClient(url, key, { auth: { persistSession: false } });
}
