import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth/session";
const links = [["/admin", "Visão geral"], ["/admin/canis", "Canis"], ["/admin/animais", "Histórias"], ["/admin/mensagens", "Mensagens"], ["/admin/doacoes", "Doações"], ["/admin/configuracoes", "Configurações"]];
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <header className="border-b border-marrom/10 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 text-sm font-bold">
          <img src="/logos/simbolo.svg" alt="" className="h-8" />
          {links.map(([h, l]) => <Link key={h} href={h} className="hover:text-terracota">{l}</Link>)}
          <form action={logout} className="ml-auto"><button className="text-terracota">Sair</button></form>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
    </>
  );
}
