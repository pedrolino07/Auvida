import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
export const metadata: Metadata = { title: "Contato", description: "Fale com a equipe da Auvida." };
export default function Contato() {
  return (
    <div className="mx-auto max-w-xl px-4 py-14">
      <h1 className="font-serif text-4xl font-bold">Contato</h1>
      <p className="mb-8 mt-3">Dúvidas, sugestões ou parcerias? Escreva para nós.</p>
      <ContactForm />
    </div>
  );
}
