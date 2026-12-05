// Perguntas frequentes. Edite os textos aqui (ou, na ETAPA 4, pelo painel).
const items = [
  ["Preciso criar uma conta para doar?", "Não. Você escolhe o valor, informa só os dados necessários para o pagamento e pronto."],
  ["Para onde vai a minha doação?", "A Auvida tem uma única vaquinha geral. A administração escolhe os canis beneficiados e decide como distribuir os recursos recebidos."],
  ["Quais as formas de pagamento?", "As formas disponíveis aparecem na página de doação e dependem do provedor de pagamento em uso."],
  ["Como posso falar com vocês?", "Pela página de contato. Respondemos por e-mail."],
];
export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-center font-serif text-3xl font-bold">Perguntas frequentes</h2>
      <div className="mt-8 space-y-3">
        {items.map(([q, a]) => (
          <details key={q} className="group rounded-2xl bg-white p-5 shadow-sm">
            <summary className="cursor-pointer list-none font-bold marker:hidden">{q}</summary>
            <p className="mt-3 text-sm leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
