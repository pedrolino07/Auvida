import { saveSettings } from "@/app/admin/actions";
import { PhotoInput } from "@/components/admin/PhotoInput";
import { btn, card, input } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";
import { photoUrl } from "@/lib/database/supabase-public";
import { getSettings } from "@/services/settings";

export default async function Configuracoes({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string }> }) {
  await requireAdmin();
  const { erro, ok } = await searchParams;
  const s = await getSettings();
  const campo = (k: keyof typeof s, label: string, ph = "") => (
    <label className="block text-sm font-bold">{label}<input name={k} defaultValue={s[k] ?? ""} placeholder={ph} className={input} /></label>
  );
  return (
    <div className="max-w-xl">
      <h1 className="font-serif text-3xl font-bold">Configurações do site</h1>
      <p className="mt-2 text-sm opacity-70">Campos em branco usam o texto padrão do site.</p>
      {ok && <p className="mt-4 rounded-xl bg-salvia/20 p-3 text-sm font-bold">Salvo! O site atualiza em até 1 minuto.</p>}
      {erro && <p className="mt-4 rounded-xl bg-terracota/10 p-3 text-sm text-terracota" role="alert">{erro}</p>}
      <form action={saveSettings} className={`${card} mt-6 space-y-4`}>
        {campo("hero_title", "Título principal")}
        <label className="block text-sm font-bold">Subtítulo<textarea name="hero_subtitle" rows={4} maxLength={500} defaultValue={s.hero_subtitle ?? ""} className={input} /></label>
        <div className="text-sm font-bold">Foto do banner (opcional)<PhotoInput name="hero_image" currentUrl={photoUrl(s.hero_image_path)} /></div>
        <hr className="border-marrom/10" />
        {campo("contact_email", "E-mail de contato", "contato@seudominio.com.br")}
        {campo("whatsapp", "WhatsApp (com DDD)", "67999999999")}
        {campo("instagram", "Link do Instagram", "https://instagram.com/...")}
        {campo("facebook", "Link do Facebook", "https://facebook.com/...")}
        <button className={btn}>Salvar</button>
      </form>
    </div>
  );
}
