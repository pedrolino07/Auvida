import { photoUrl } from "@/lib/database/supabase-public";
// Mostra a foto; se ainda não houver, mostra um espaço reservado com o símbolo da marca.
export function Photo({ path, alt, className = "" }: { path?: string | null; alt: string; className?: string }) {
  const url = photoUrl(path);
  if (!url) {
    return (
      <div className={`flex items-center justify-center bg-amber-100/60 ${className}`} aria-hidden="true">
        <img src="/logos/simbolo.svg" alt="" className="h-1/3 opacity-40" />
      </div>
    );
  }
  return <img src={url} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
}
