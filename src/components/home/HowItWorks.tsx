const steps = [
  ["1", "Escolha um valor", "Qualquer quantia ajuda. Sem cadastro."],
  ["2", "Faça a doação", "Pague pela forma disponível na página de doação."],
  ["3", "Vire cuidado", "A administração direciona os recursos aos canis beneficiados."],
];
export function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center font-serif text-3xl font-bold">Como funciona a vaquinha</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {steps.map(([n, t, d]) => (
          <div key={n} className="rounded-3xl bg-white p-6 text-center shadow-md">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ambar font-serif text-xl font-bold text-marrom">{n}</span>
            <h3 className="mt-4 font-serif text-xl font-bold">{t}</h3><p className="mt-2 text-sm">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
