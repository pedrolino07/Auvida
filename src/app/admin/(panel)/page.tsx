import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import { dataHora, reais } from "@/lib/utils/format";
import { card } from "@/components/admin/ui";

async function count(table: string, filter?: [string, string]) {
  let q = supabaseAdmin().from(table).select("id", { count: "exact", head: true });
  if (filter) q = q.eq(filter[0], filter[1]);
  return (await q).count ?? 0;
}
export default async function Overview() {
  await requireAdmin();
  const db = supabaseAdmin();
  const [{ data: ok }, pend, unread, shelters, animals, { data: last }, { data: logs }] = await Promise.all([
    db.from("donations").select("amount_cents").eq("status", "approved"),
    count("donations", ["status", "pending"]), count("contact_messages", ["status", "new"]), count("shelters"), count("animals"),
    db.from("donations").select("id,amount_cents,status,created_at").order("created_at", { ascending: false }).limit(5),
    db.from("audit_log").select("event,ip,created_at").order("created_at", { ascending: false }).limit(8),
  ]);
  const total = (ok ?? []).reduce((s, d) => s + d.amount_cents, 0);
  const box = (t: string, v: string | number, href?: string) => (
    <div className={card}><p className="text-xs font-bold uppercase opacity-60">{t}</p><p className="mt-1 font-serif text-3xl font-bold">{href ? <Link href={href}>{v}</Link> : v}</p></div>
  );
  return (
    <div className="space-y-8">
      <h1 className="font-serif text-3xl font-bold">Visão geral</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {box("Recebido (confirmado)", reais(total))}{box("Doações pendentes", pend, "/admin/doacoes")}{box("Mensagens novas", unread, "/admin/mensagens")}
        {box("Canis cadastrados", shelters, "/admin/canis")}{box("Histórias cadastradas", animals, "/admin/animais")}
      </div>
      <p className="text-xs opacity-70">Só doações com status “aprovado” contam como dinheiro recebido. Pendentes ainda não são valores recebidos.</p>
      <section className={card}><h2 className="font-bold">Últimas doações</h2>
        {(last ?? []).length ? <ul className="mt-2 text-sm">{last!.map((d) => <li key={d.id}>{dataHora(d.created_at)} · {reais(d.amount_cents)} · {d.status}</li>)}</ul> : <p className="mt-2 text-sm opacity-70">Nenhuma doação ainda.</p>}
      </section>
      <section className={card}><h2 className="font-bold">Atividade recente (segurança)</h2>
        {(logs ?? []).length ? <ul className="mt-2 text-sm">{logs!.map((l, i) => <li key={i}>{dataHora(l.created_at)} · {l.event}{l.ip ? ` · ${l.ip}` : ""}</li>)}</ul> : <p className="mt-2 text-sm opacity-70">Sem registros.</p>}
      </section>
    </div>
  );
}
