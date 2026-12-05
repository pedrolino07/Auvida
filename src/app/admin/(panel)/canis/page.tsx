import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import { btn, card } from "@/components/admin/ui";
export default async function Canis() {
  await requireAdmin();
  const { data } = await supabaseAdmin().from("shelters").select("id,name,city,is_published,is_beneficiary,sort_order").order("sort_order");
  return (
    <div>
      <div className="flex items-center justify-between"><h1 className="font-serif text-3xl font-bold">Canis</h1><Link href="/admin/canis/novo" className={btn}>+ Novo canil</Link></div>
      <div className="mt-6 space-y-3">
        {(data ?? []).map((s) => (
          <Link key={s.id} href={`/admin/canis/${s.id}`} className={`${card} block hover:shadow-lg`}>
            <p className="font-bold">{s.name} <span className="font-normal opacity-60">· {s.city}</span></p>
            <p className="text-xs opacity-70">{s.is_published ? "Visível no site" : "Oculto"}{s.is_beneficiary ? " · Beneficiado" : ""} · ordem {s.sort_order}</p>
          </Link>
        ))}
        {!data?.length && <p className="opacity-70">Nenhum canil cadastrado.</p>}
      </div>
    </div>
  );
}
