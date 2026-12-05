import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import { btn, card } from "@/components/admin/ui";
export default async function Animais() {
  await requireAdmin();
  const { data } = await supabaseAdmin().from("animals").select("id,name,is_published,sort_order").order("sort_order");
  return (
    <div>
      <div className="flex items-center justify-between"><h1 className="font-serif text-3xl font-bold">Histórias dos cães</h1><Link href="/admin/animais/novo" className={btn}>+ Nova história</Link></div>
      <div className="mt-6 space-y-3">
        {(data ?? []).map((a) => (
          <Link key={a.id} href={`/admin/animais/${a.id}`} className={`${card} block hover:shadow-lg`}>
            <p className="font-bold">{a.name}</p><p className="text-xs opacity-70">{a.is_published ? "Publicada" : "Rascunho"} · ordem {a.sort_order}</p>
          </Link>
        ))}
        {!data?.length && <p className="opacity-70">Nenhuma história cadastrada.</p>}
      </div>
    </div>
  );
}
