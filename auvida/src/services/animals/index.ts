import { supabasePublic } from "@/lib/database/supabase-public";
import type { Animal } from "@/types";
// Histórias publicadas, na ordem definida no painel.
export async function listAnimals(limit?: number): Promise<Animal[]> {
  const db = supabasePublic();
  if (!db) return [];
  let q = db.from("animals").select("id,name,story,photo_path,city,shelters(name)").eq("is_published", true).order("sort_order");
  if (limit) q = q.limit(limit);
  const { data } = await q;
  return (data as unknown as Animal[]) ?? [];
}
