import { supabasePublic } from "@/lib/database/supabase-public";
export type SiteSettings = Partial<Record<"hero_title" | "hero_subtitle" | "hero_image_path" | "contact_email" | "whatsapp" | "instagram" | "facebook", string>>;
// Textos e contatos editados no painel. O que estiver vazio usa o padrão de src/config/site.ts.
export async function getSettings(): Promise<SiteSettings> {
  const db = supabasePublic();
  if (!db) return {};
  const { data } = await db.from("site_settings").select("key,value");
  const out: Record<string, string> = {};
  (data ?? []).forEach((r: { key: string; value: unknown }) => { if (typeof r.value === "string" && r.value) out[r.key] = r.value; });
  return out as SiteSettings;
}
