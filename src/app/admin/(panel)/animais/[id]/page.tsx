import { notFound } from "next/navigation";
import { deleteAnimal, saveAnimal } from "@/app/admin/actions";
import { PhotoInput } from "@/components/admin/PhotoInput";
import { btn, card, input } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import { photoUrl } from "@/lib/database/supabase-public";

export default async function EditarAnimal({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string }> }) {
  await requireAdmin();
  const { id } = await params; const { erro } = await searchParams;
  const db = supabaseAdmin();
  let a: Record<string, any> | null = null;
  if (id !== "novo") {
    const { data } = await db.from("animals").select("*").eq("id", id).maybeSingle();
    if (!data) notFound(); a = data;
  }
  const { data: shelters } = await db.from("shelters").select("id,name").order("name");
  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-3xl font-bold">{a ? "Editar história" : "Nova história"}</h1>
      {erro && <p className="mt-4 rounded-xl bg-terracota/10 p-3 text-sm text-terracota" role="alert">{erro}</p>}
      <form action={saveAnimal} className={`${card} mt-6 space-y-4`}>
        <input type="hidden" name="id" value={a?.id ?? ""} />
        <label className="block text-sm font-bold">Nome ou identificação<input name="name" required maxLength={80} defaultValue={a?.name} className={input} /></label>
        <label className="block text-sm font-bold">História (escreva só fatos reais)<textarea name="story" rows={6} maxLength={3000} defaultValue={a?.story ?? ""} className={input} /></label>
        <label className="block text-sm font-bold">Cidade<input name="city" maxLength={80} defaultValue={a?.city ?? ""} className={input} /></label>
        <label className="block text-sm font-bold">Canil responsável
          <select name="shelter_id" defaultValue={a?.shelter_id ?? ""} className={input}><option value="">(nenhum)</option>{(shelters ?? []).map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
        <div className="text-sm font-bold">Foto<PhotoInput currentUrl={photoUrl(a?.photo_path)} /></div>
        <label className="block text-sm font-bold">Ordem de exibição<input name="sort_order" type="number" min={0} defaultValue={a?.sort_order ?? 0} className={input} /></label>
        <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" name="is_published" defaultChecked={a?.is_published} /> Publicar no site</label>
        <button className={btn}>Salvar</button>
      </form>
      {a && <form action={deleteAnimal} className="mt-6"><input type="hidden" name="id" value={a.id} /><button className="text-sm font-bold text-terracota underline">Remover esta história</button></form>}
    </div>
  );
}
