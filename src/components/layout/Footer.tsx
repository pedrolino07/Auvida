import Link from "next/link";
import { siteConfig } from "@/config/site";
export function Footer() {
  const { instagram, facebook } = siteConfig.social;
  return (
    <footer className="bg-noite text-creme">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div><img src="/logos/logo-escuro.svg" alt={siteConfig.name} className="h-14 w-auto" /><p className="mt-3 text-sm opacity-80">{siteConfig.region}</p></div>
        <nav className="flex flex-col gap-2 text-sm">
          <Link href="/doe">Quero ajudar</Link><Link href="/historias">Histórias</Link><Link href="/sobre">Sobre o projeto</Link><Link href="/contato">Contato</Link>
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          {siteConfig.contactEmail && <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>}
          {instagram && <a href={instagram} rel="noopener noreferrer">Instagram</a>}
          {facebook && <a href={facebook} rel="noopener noreferrer">Facebook</a>}
        </div>
      </div>
      <p className="border-t border-creme/10 py-4 text-center text-xs opacity-60">© {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.</p>
    </footer>
  );
}
