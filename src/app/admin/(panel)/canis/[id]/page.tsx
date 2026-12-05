import { notFound } from "next/navigation";
import { deleteShelter, saveShelter } from "@/app/admin/actions";
import { PhotoInput } from "@/components/admin/PhotoInput";
import { btn, card, input } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import { photoUrl } from "@/lib/database/supabase-public";

export default async function EditarCanil({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string }> }) {
  await requireAdmin();
  const { id } = await params; const { erro } = await searchParams;
  let s: Record<string, any> | null = null;
  if (id !== "novo") {
    const { data } = await supabaseAdmin().from("shelters").select("*").eq("id", id).maybeSingle();
    if (!data) notFound(); s = data;
  }
  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-3xl font-bold">{s ? "Editar canil" : "Novo canil"}</h1>
      {erro && <p className="mt-4 rounded-xl bg-terracota/10 p-3 text-sm text-terracota" role="alert">{erro}</p>}
      <form action={saveShelter} className={`${card} mt-6 space-y-4`}>
        <input type="hidden" name="id" value={s?.id ?? ""} />
        <label className="block text-sm font-bold">Nome<input name="name" required maxLength={120} defaultValue={s?.name} className={input} /></label>
        <label className="block text-sm font-bold">Cidade<input name="city" required maxLength={80} defaultValue={s?.city} className={input} /></label>
        <label className="block text-sm font-bold">Descrição<textarea name="description" rows={4} maxLength={1500} defaultValue={s?.description ?? ""} className={input} /></label>
        <div className="text-sm font-bold">Foto<PhotoInput currentUrl={photoUrl(s?.photo_path)} /></div>
        <label className="block text-sm font-bold">Ordem de exibição (menor aparece primeiro)<input name="sort_order" type="number" min={0} defaultValue={s?.sort_order ?? 0} className={input} /></label>
        <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" name="is_beneficiary" defaultChecked={s?.is_beneficiary} /> Canil beneficiado</label>
        <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" name="is_published" defaultChecked={s?.is_published} /> Mostrar no site</label>
        <button className={btn}>Salvar</button>
      </form>
      {s && <form action={deleteShelter} className="mt-6"><input type="hidden" name="id" value={s.id} /><button className="text-sm font-bold text-terracota underline">Remover este canil</button></form>}
    </div>
  );
}
