import Link from "next/link";
export function LinkButton({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "light" }) {
  const base = "inline-block rounded-full px-8 py-4 text-base font-extrabold tracking-wide shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-ambar";
  const color = variant === "primary" ? "bg-terracota text-creme" : "bg-creme text-marrom";
  return <Link href={href} className={`${base} ${color}`}>{children}</Link>;
}
