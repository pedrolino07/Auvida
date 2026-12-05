import { deleteMessage, setMessageStatus } from "@/app/admin/actions";
import { btnLight, card } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";
import { supabaseAdmin } from "@/lib/database/supabase-server";
import { dataHora } from "@/lib/utils/format";
const rotulo: Record<string, string> = { new: "Nova", read: "Lida", archived: "Arquivada" };
export default async function Mensagens() {
  await requireAdmin();
  const { data } = await supabaseAdmin().from("contact_messages").select("*").order("created_at", { ascending: false }).limit(200);
  const botao = (id: string, status: string, label: string) => (
    <form action={setMessageStatus}><input type="hidden" name="id" value={id} /><input type="hidden" name="status" value={status} /><button className={btnLight}>{label}</button></form>
  );
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold">Mensagens</h1>
      <div className="mt-6 space-y-3">
        {(data ?? []).map((m) => (
          <article key={m.id} className={card}>
            <p className="text-xs opacity-60">{dataHora(m.created_at)} · {rotulo[m.status]}</p>
            <p className="mt-1 font-bold">{m.subject}</p>
            <p className="text-sm">{m.name} · <a className="underline" href={`mailto:${m.email}`}>{m.email}</a></p>
            <p className="mt-2 whitespace-pre-wrap text-sm">{m.message}</p>
            <div className="mt-3 flex gap-2">
              {m.status !== "read" && botao(m.id, "read", "Marcar como lida")}
              {m.status !== "archived" && botao(m.id, "archived", "Arquivar")}
              <form action={deleteMessage}><input type="hidden" name="id" value={m.id} /><button className={btnLight}>Excluir</button></form>
            </div>
          </article>
        ))}
        {!data?.length && <p className="opacity-70">Nenhuma mensagem.</p>}
      </div>
    </div>
  );
}
