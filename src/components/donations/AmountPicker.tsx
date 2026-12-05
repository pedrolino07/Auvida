"use client";
import { useState } from "react";
import { siteConfig } from "@/config/site";

const reais = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// Escolha do valor. O botão só funciona quando siteConfig.donation.enabled = true (ETAPA 6/7).
export function AmountPicker() {
  const { suggestedAmountsCents, minAmountCents, enabled } = siteConfig.donation;
  const [selected, setSelected] = useState<number | null>(suggestedAmountsCents[1]);
  const [custom, setCustom] = useState("");
  const customCents = Math.round(parseFloat(custom.replace(",", ".")) * 100);
  const amount = custom ? (Number.isFinite(customCents) ? customCents : 0) : selected ?? 0;
  const valid = amount >= minAmountCents;

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8">
      <p className="font-bold">Escolha o valor da sua doação</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {suggestedAmountsCents.map((c) => (
          <button key={c} type="button" onClick={() => { setSelected(c); setCustom(""); }} aria-pressed={!custom && selected === c}
            className={`rounded-2xl border-2 py-3 font-extrabold transition ${!custom && selected === c ? "border-terracota bg-terracota text-creme" : "border-marrom/15 hover:border-terracota"}`}>
            {reais(c)}
          </button>
        ))}
      </div>
      <label className="mt-5 block text-sm font-bold" htmlFor="outro">Outro valor (R$)</label>
      <input id="outro" inputMode="decimal" value={custom} onChange={(e) => setCustom(e.target.value.replace(/[^0-9,.]/g, ""))} placeholder="Ex.: 35,00"
        className="mt-1 w-full rounded-2xl border-2 border-marrom/15 px-4 py-3 focus:border-terracota focus:outline-none" />
      {!valid && <p className="mt-2 text-sm text-terracota">O valor mínimo é {reais(minAmountCents)}.</p>}
      <button type="button" disabled={!enabled || !valid}
        className="mt-6 w-full rounded-full bg-terracota py-4 text-lg font-extrabold text-creme disabled:cursor-not-allowed disabled:opacity-50">
        {enabled ? `CONTINUAR · ${reais(amount)}` : "Doações ainda não ativadas"}
      </button>
      {!enabled && <p className="mt-3 text-center text-xs opacity-70">Estamos finalizando a integração de pagamentos. Volte em breve.</p>}
    </div>
  );
}
