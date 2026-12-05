import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";

// Cliente do Supabase ligado ao login (cookies) de quem está acessando.
export async function supabaseSession() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => { try { list.forEach(({ name, value, options }) => store.set(name, value, options)); } catch { /* páginas não podem gravar cookie; o middleware cuida */ } },
    },
  });
}

export function adminEmail() { return process.env.ADMIN_EMAIL?.trim().toLowerCase() || null; }

// PORTEIRO DO PAINEL. Toda página e toda ação do /admin chama esta função primeiro.
// Regra "tudo proibido por padrão": sem ADMIN_EMAIL configurado, o painel nem existe (erro 404).
export async function requireAdmin() {
  const owner = adminEmail();
  if (!owner) notFound();
  const { data } = await (await supabaseSession()).auth.getUser();
  const user = data.user;
  if (!user || !user.email_confirmed_at || user.email?.toLowerCase() !== owner) redirect("/admin/login");
  return user;
}
