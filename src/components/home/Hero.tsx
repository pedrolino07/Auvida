import { siteConfig } from "@/config/site";
import { LinkButton } from "@/components/ui/LinkButton";
export function Hero() {
  const bg = siteConfig.heroImage ? { backgroundImage: `linear-gradient(rgba(43,30,26,.55),rgba(43,30,26,.55)),url(${siteConfig.heroImage})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined;
  return (
    <section className={`relative overflow-hidden ${siteConfig.heroImage ? "text-creme" : "bg-gradient-to-br from-terracota to-[#8f3a28] text-creme"}`} style={bg}>
      <img src="/logos/simbolo.svg" alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 -top-10 w-80 opacity-10 sm:w-[28rem]" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-32">
        <h1 className="animar max-w-3xl font-serif text-4xl font-bold leading-tight sm:text-6xl">{siteConfig.tagline}</h1>
        <p className="animar mt-6 max-w-2xl text-lg leading-relaxed opacity-95" style={{ animationDelay: ".15s" }}>
          Por trás de cada olhar existe uma história. Sua contribuição pode ajudar a transformar abandono em cuidado, sofrimento em recuperação e vidas esquecidas em novas oportunidades.
        </p>
        <div className="animar mt-10" style={{ animationDelay: ".3s" }}><LinkButton href="/doe" variant="light">QUERO AJUDAR</LinkButton></div>
      </div>
    </section>
  );
}
