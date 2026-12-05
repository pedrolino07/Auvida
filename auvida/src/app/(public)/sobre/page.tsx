import type { Metadata } from "next";
export const metadata: Metadata = { title: "Sobre o projeto", description: "Por que a Auvida existe e como funcionam as contribuições." };
export default function Sobre() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 leading-relaxed">
      <h1 className="font-serif text-4xl font-bold">Sobre a Auvida</h1>
      <h2 className="mt-8 font-serif text-2xl font-bold">Por que existimos</h2>
      <p className="mt-2">A Auvida nasceu para apoiar cães abandonados, doentes ou resgatados de maus-tratos e os canis que cuidam deles em Mato Grosso do Sul.</p>
      <h2 className="mt-8 font-serif text-2xl font-bold">Como funcionam as contribuições</h2>
      <p className="mt-2">Existe uma única vaquinha geral, sem meta e sem prazo. A administração recebe as contribuições e decide como distribuí-las entre os canis beneficiados.</p>
      <h2 className="mt-8 font-serif text-2xl font-bold">Como os canis são escolhidos</h2>
      <p className="mt-2">Os canis são selecionados pessoalmente pela administração. {/* REVISAR: descreva aqui os critérios reais de escolha. */}</p>
    </div>
  );
}
