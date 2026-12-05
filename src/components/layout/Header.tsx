import Link from "next/link";
import { siteConfig } from "@/config/site";
const links = [["/historias", "Histórias"], ["/sobre", "Sobre"], ["/contato", "Contato"]];
export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-marrom/10 bg-creme/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <Link href="/" aria-label={siteConfig.name}><img src="/logos/logo-claro.svg" alt={siteConfig.name} className="h-12 w-auto" /></Link>
        <nav className="flex items-center gap-4 text-sm font-bold sm:gap-6">
          {links.map(([href, label]) => <Link key={href} href={href} className="hidden hover:text-terracota sm:block">{label}</Link>)}
          <Link href="/doe" className="rounded-full bg-terracota px-5 py-2 text-creme hover:opacity-90">Doar</Link>
        </nav>
      </div>
    </header>
  );
}
