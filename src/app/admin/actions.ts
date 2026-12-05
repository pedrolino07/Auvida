"use server";
// TODAS as alterações do painel passam por aqui. Cada ação começa conferindo se quem chama é o administrador.
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminEmail, requireAdmin, supabaseSession } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import { audit } from "@/lib/security/audit";
import { removePhoto, uploadPhoto } from "@/lib/utils/upload";
import { animalSchema, settingsSchema, shelterSchema, uuid } from "@/lib/validation/admin";

const fail = (to: string, msg: string): never => redirect(`${to}?erro=${encodeURIComponent(msg)}`);
const refresh = () => revalidatePath("/", "layout");
const text = (fd: FormData, k: string) => String(fd.get(k) ?? "");

// ----- login / logout -----
export async function login(_: { error?: string } | null, fd: FormData) {
  const owner = adminEmail();
  const email = text(fd, "email").trim().toLowerCase();
  const generic = { error: "E-mail ou senha incorretos." };
  if (!owner || email !== owner) { await audit("login_negado", { email }); return generic; }
  const { error } = await (await supabaseSession()).auth.signInWithPassword({ email, password: text(fd, "password") });
  if (error) { await audit("login_falhou"); return generic; }
  await audit("login_ok");
  redirect("/admin");
}
export async function logout() {
  await audit("logout");
  await (await supabaseSession()).auth.signOut();
  redirect("/admin/login");
}

// ----- canis -----
export async function saveShelter(fd: FormData) {
  await requireAdmin();
  const idRaw = text(fd, "id"); const back = `/admin/canis/${idRaw || "novo"}`;
  if (idRaw && !uuid.safeParse(idRaw).success) fail(back, "Registro inválido.");
  const p = shelterSchema.safeParse({ name: fd.get("name"), city: fd.get("city"), description: text(fd, "description"), sort_order: fd.get("sort_order") || 0 });
  if (!p.success) fail(back, "Confira os campos: nome e cidade são obrigatórios.");
  const row: Record<string, unknown> = { ...p.data!, description: p.data!.description || null, is_beneficiary: fd.get("is_beneficiary") === "on", is_published: fd.get("is_published") === "on", updated_at: new Date().toISOString() };
  const db = supabaseAdmin();
  const file = fd.get("photo");
  if (file instanceof File && file.size > 0) {
    try { row.photo_path = await uploadPhoto(file, "canis"); } catch (e) { fail(back, e instanceof Error ? e.message : "Erro na foto."); }
    if (idRaw) { const { data } = await db.from("shelters").select("photo_path").eq("id", idRaw).maybeSingle(); await removePhoto(data?.photo_path); }
  }
  const { error } = idRaw ? await db.from("shelters").update(row).eq("id", idRaw) : await db.from("shelters").insert(row);
  if (error) fail(back, "Não foi possível salvar.");
  await audit(idRaw ? "canil_editado" : "canil_criado", { name: row.name });
  refresh(); redirect("/admin/canis");
}
export async function deleteShelter(fd: FormData) {
  await requireAdmin();
  const id = text(fd, "id"); if (!uuid.safeParse(id).success) return;
  const db = supabaseAdmin();
  const { data } = await db.from("shelters").select("photo_path").eq("id", id).maybeSingle();
  await db.from("shelters").delete().eq("id", id); await removePhoto(data?.photo_path);
  await audit("canil_removido", { id }); refresh(); redirect("/admin/canis");
}

// ----- animais / histórias -----
export async function saveAnimal(fd: FormData) {
  await requireAdmin();
  const idRaw = text(fd, "id"); const back = `/admin/animais/${idRaw || "novo"}`;
  if (idRaw && !uuid.safeParse(idRaw).success) fail(back, "Registro inválido.");
  const p = animalSchema.safeParse({ name: fd.get("name"), story: text(fd, "story"), city: text(fd, "city"), shelter_id: text(fd, "shelter_id"), sort_order: fd.get("sort_order") || 0 });
  if (!p.success) fail(back, "Confira os campos: o nome é obrigatório.");
  const d = p.data!;
  const row: Record<string, unknown> = { name: d.name, story: d.story || null, city: d.city || null, shelter_id: d.shelter_id || null, sort_order: d.sort_order, is_published: fd.get("is_published") === "on", updated_at: new Date().toISOString() };
  const db = supabaseAdmin();
  const file = fd.get("photo");
  if (file instanceof File && file.size > 0) {
    try { row.photo_path = await uploadPhoto(file, "animais"); } catch (e) { fail(back, e instanceof Error ? e.message : "Erro na foto."); }
    if (idRaw) { const { data } = await db.from("animals").select("photo_path").eq("id", idRaw).maybeSingle(); await removePhoto(data?.photo_path); }
  }
  const { error } = idRaw ? await db.from("animals").update(row).eq("id", idRaw) : await db.from("animals").insert(row);
  if (error) fail(back, "Não foi possível salvar.");
  await audit(idRaw ? "animal_editado" : "animal_criado", { name: row.name });
  refresh(); redirect("/admin/animais");
}
export async function deleteAnimal(fd: FormData) {
  await requireAdmin();
  const id = text(fd, "id"); if (!uuid.safeParse(id).success) return;
  const db = supabaseAdmin();
  const { data } = await db.from("animals").select("photo_path").eq("id", id).maybeSingle();
  await db.from("animals").delete().eq("id", id); await removePhoto(data?.photo_path);
  await audit("animal_removido", { id }); refresh(); redirect("/admin/animais");
}

// ----- mensagens de contato -----
export async function setMessageStatus(fd: FormData) {
  await requireAdmin();
  const id = text(fd, "id"), status = text(fd, "status");
  if (!uuid.safeParse(id).success || !["new", "read", "archived"].includes(status)) return;
  await supabaseAdmin().from("contact_messages").update({ status }).eq("id", id);
  revalidatePath("/admin/mensagens");
}
export async function deleteMessage(fd: FormData) {
  await requireAdmin();
  const id = text(fd, "id"); if (!uuid.safeParse(id).success) return;
  await supabaseAdmin().from("contact_messages").delete().eq("id", id);
  await audit("mensagem_excluida", { id }); revalidatePath("/admin/mensagens");
}

// ----- textos e contatos do site -----
export async function saveSettings(fd: FormData) {
  await requireAdmin();
  const back = "/admin/configuracoes";
  const keys = ["hero_title", "hero_subtitle", "contact_email", "whatsapp", "instagram", "facebook"] as const;
  const p = settingsSchema.safeParse(Object.fromEntries(keys.map((k) => [k, text(fd, k)])));
  if (!p.success) fail(back, "Confira os campos: e-mail e links precisam ser válidos (links começam com https://).");
  const db = supabaseAdmin();
  const rows: { key: string; value: string }[] = Object.entries(p.data!).map(([key, value]) => ({ key, value }));
  const file = fd.get("hero_image");
  if (file instanceof File && file.size > 0) {
    try { const path = await uploadPhoto(file, "site"); rows.push({ key: "hero_image_path", value: path }); } catch (e) { fail(back, e instanceof Error ? e.message : "Erro na foto."); }
    const { data } = await db.from("site_settings").select("value").eq("key", "hero_image_path").maybeSingle();
    if (typeof data?.value === "string") await removePhoto(data.value);
  }
  const { error } = await db.from("site_settings").upsert(rows.map((r) => ({ ...r, updated_at: new Date().toISOString() })));
  if (error) fail(back, "Não foi possível salvar.");
  await audit("configuracoes_alteradas"); refresh(); redirect(`${back}?ok=1`);
}
