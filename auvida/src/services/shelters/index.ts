import { supabasePublic } from "@/lib/database/supabase-public";
import type { Shelter } from "@/types";
// Canis publicados, na ordem definida no painel. Se der erro, devolve lista vazia (o site não quebra).
export async function listShelters(): Promise<Shelter[]> {
  const db = supabasePublic();
  if (!db) return [];
  const { data } = await db.from("shelters").select("id,name,city,description,photo_path,is_beneficiary").eq("is_published", true).order("sort_order");
  return (data as Shelter[]) ?? [];
}
