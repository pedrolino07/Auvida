import { requireAdmin } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import { dataHora, reais } from "@/lib/utils/format";
import { card } from "@/components/admin/ui";
const rotulo: Record<string, string> = { pending: "Pendente", approved: "Aprovado", refused: "Recusado", expired: "Expirado", refunded: "Reembolsado" };
export default async function Doacoes() {
  await requireAdmin();
  const { data } = await supabaseAdmin().from("donations").select("*").order("created_at", { ascending: false }).limit(200);
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">Doações</h1>
      <p className="mt-2 text-sm opacity-70">Somente “Aprovado” é dinheiro recebido. Esta lista é só de consulta.</p>
      <div className={`${card} mt-6 overflow-x-auto`}>
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b font-bold"><th className="py-2">Data</th><th>Valor</th><th>Status</th><th>Forma</th><th>Taxa</th><th>Transação</th><th>Modo</th></tr></thead>
          <tbody>{(data ?? []).map((d) => (
            <tr key={d.id} className="border-b border-marrom/10"><td className="py-2">{dataHora(d.created_at)}</td><td>{reais(d.amount_cents)}</td><td>{rotulo[d.status]}</td>
              <td>{d.payment_method ?? "-"}</td><td>{d.fee_cents != null ? reais(d.fee_cents) : "-"}</td><td className="max-w-[10rem] truncate">{d.provider_transaction_id ?? "-"}</td><td>{d.mode === "test" ? "teste" : "real"}</td></tr>
          ))}</tbody>
        </table>
        {!data?.length && <p className="py-4 opacity-70">Nenhuma doação registrada.</p>}
      </div>
    </div>
  );
}
