import type { Metadata } from "next";
import { AmountPicker } from "@/components/donations/AmountPicker";
export const metadata: Metadata = { title: "Quero ajudar", description: "Contribua com qualquer valor para ajudar cães resgatados e canis em Mato Grosso do Sul." };
export default function Doe() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="font-serif text-4xl font-bold">Quero ajudar</h1>
      <p className="mt-4 leading-relaxed">Sua contribuição vai para a vaquinha geral da Auvida. A administração escolhe os canis beneficiados e decide como distribuir os recursos. Não é preciso criar conta.</p>
      <div className="mt-8"><AmountPicker /></div>
      <ul className="mt-8 space-y-2 text-sm opacity-80">
        <li>• Pedimos apenas os dados necessários para processar o pagamento.</li>
        <li>• As formas de pagamento disponíveis aparecem na próxima etapa.</li>
      </ul>
    </div>
  );
}
