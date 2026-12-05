import { Photo } from "@/components/ui/Photo";
import type { Shelter } from "@/types";
export function ShelterCard({ s }: { s: Shelter }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-md">
      <Photo path={s.photo_path} alt={`Foto do canil ${s.name}`} className="h-48 w-full" />
      <div className="p-5">
        <h3 className="font-serif text-xl font-bold">{s.name}</h3>
        <p className="text-xs font-bold uppercase tracking-wide text-salvia">{s.city}</p>
        {s.description && <p className="mt-2 text-sm leading-relaxed">{s.description}</p>}
      </div>
    </article>
  );
}
