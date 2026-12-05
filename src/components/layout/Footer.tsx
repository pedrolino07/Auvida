import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { SiteSettings } from "@/services/settings";

export function Footer({ settings }: { settings: SiteSettings }) {
  const email = settings.contact_email || siteConfig.contactEmail;
  const instagram = settings.instagram || siteConfig.social.instagram;
  const facebook = settings.facebook || siteConfig.social.facebook;
  const zap = (settings.whatsapp || siteConfig.whatsapp).replace(/\D/g, "");
  return (
    <footer className="bg-noite text-creme">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div><img src="/logos/logo-escuro.svg" alt={siteConfig.name} className="h-14 w-auto" /><p className="mt-3 text-sm opacity-80">{siteConfig.region}</p></div>
        <nav className="flex flex-col gap-2 text-sm">
          <Link href="/doe">Quero ajudar</Link><Link href="/historias">Histórias</Link><Link href="/sobre">Sobre o projeto</Link><Link href="/contato">Contato</Link>
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {zap && <a href={`https://wa.me/${zap}`} rel="noopener noreferrer">WhatsApp</a>}
          {instagram && <a href={instagram} rel="noopener noreferrer">Instagram</a>}
          {facebook && <a href={facebook} rel="noopener noreferrer">Facebook</a>}
        </div>
      </div>
      <p className="border-t border-creme/10 py-4 text-center text-xs opacity-60">© {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.</p>
    </footer>
  );
}
