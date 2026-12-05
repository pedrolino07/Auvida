import type { Metadata } from "next";
import { AnimalCard } from "@/components/animals/AnimalCard";
import { listAnimals } from "@/services/animals";
export const metadata: Metadata = { title: "Histórias", description: "Conheça cães que receberam ajuda de canis apoiados pela Auvida." };
export const revalidate = 60;
export default async function Historias() {
  const animals = await listAnimals();
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="font-serif text-4xl font-bold">Histórias</h1>
      {animals.length ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{animals.map((a) => <AnimalCard key={a.id} a={a} />)}</div>
      ) : <p className="mt-8 opacity-70">As histórias serão publicadas em breve.</p>}
    </div>
  );
}
