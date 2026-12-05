import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Faq } from "@/components/home/Faq";
import { AnimalCard } from "@/components/animals/AnimalCard";
import { ShelterCard } from "@/components/shelters/ShelterCard";
import { LinkButton } from "@/components/ui/LinkButton";
import { listAnimals } from "@/services/animals";
import { listShelters } from "@/services/shelters";
import { getSettings } from "@/services/settings";

export const revalidate = 60; // atualiza o conteúdo a cada 60 segundos

export default async function Home() {
  const [animals, shelters, settings] = await Promise.all([listAnimals(3), listShelters(), getSettings()]);
  return (
    <>
      <Hero settings={settings} />
      <HowItWorks />
      <section className="bg-white/60 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-serif text-3xl font-bold">Histórias</h2>
          {animals.length ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-3">{animals.map((a) => <AnimalCard key={a.id} a={a} />)}</div>
          ) : <p className="mt-6 text-center opacity-70">Em breve, as histórias dos cães ajudados aparecerão aqui.</p>}
          <div className="mt-8 text-center"><LinkButton href="/historias">Ver todas</LinkButton></div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-serif text-3xl font-bold">Canis beneficiados</h2>
        {shelters.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shelters.map((s) => <ShelterCard key={s.id} s={s} />)}</div>
        ) : <p className="mt-6 text-center opacity-70">Em breve, apresentaremos os canis que recebem a ajuda.</p>}
      </section>
      <Faq />
      <section className="bg-terracota py-14 text-center text-creme">
        <h2 className="font-serif text-3xl font-bold">Uma chance muda tudo.</h2>
        <div className="mt-6"><LinkButton href="/doe" variant="light">QUERO AJUDAR</LinkButton></div>
      </section>
    </>
  );
}
