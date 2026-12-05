import { notFound, redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { adminEmail, supabaseSession } from "@/lib/auth/session";
export default async function LoginPage() {
  const owner = adminEmail();
  if (!owner) notFound(); // painel desligado até configurar ADMIN_EMAIL
  const { data } = await (await supabaseSession()).auth.getUser();
  if (data.user?.email?.toLowerCase() === owner) redirect("/admin");
  return (
    <div className="mx-auto max-w-sm px-4 py-20">
      <img src="/logos/logo-claro.svg" alt="Auvida" className="mx-auto mb-8 h-14" />
      <div className="rounded-3xl bg-white p-6 shadow-lg"><h1 className="mb-4 font-serif text-2xl font-bold">Entrar no painel</h1><LoginForm /></div>
    </div>
  );
}
