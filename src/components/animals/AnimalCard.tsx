import { Photo } from "@/components/ui/Photo";
import type { Animal } from "@/types";
export function AnimalCard({ a }: { a: Animal }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <Photo path={a.photo_path} alt={`Foto de ${a.name}`} className="h-64 w-full" />
      <div className="p-5">
        <h3 className="font-serif text-2xl font-bold">{a.name}</h3>
        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-salvia">{[a.shelters?.name, a.city].filter(Boolean).join(" · ")}</p>
        {a.story && <p className="mt-3 text-sm leading-relaxed">{a.story}</p>}
      </div>
    </article>
  );
}
