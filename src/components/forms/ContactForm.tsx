"use client";
import { useState } from "react";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? "Erro ao enviar.");
      setState("ok");
    } catch (err) { setMsg(err instanceof Error ? err.message : "Erro ao enviar."); setState("error"); }
  }
  if (state === "ok") return <p className="rounded-2xl bg-white p-6 font-bold shadow">Mensagem enviada. Obrigado pelo contato!</p>;
  const field = "mt-1 w-full rounded-2xl border-2 border-marrom/15 px-4 py-3 focus:border-terracota focus:outline-none";
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-white p-6 shadow-lg">
      <div><label htmlFor="name" className="text-sm font-bold">Nome</label><input id="name" name="name" required maxLength={100} className={field} /></div>
      <div><label htmlFor="email" className="text-sm font-bold">E-mail</label><input id="email" name="email" type="email" required maxLength={150} className={field} /></div>
      <div><label htmlFor="subject" className="text-sm font-bold">Assunto</label><input id="subject" name="subject" required maxLength={150} className={field} /></div>
      <div><label htmlFor="message" className="text-sm font-bold">Mensagem</label><textarea id="message" name="message" required rows={5} maxLength={3000} className={field} /></div>
      {/* Campo-armadilha contra robôs: pessoas não veem, robôs preenchem. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state === "error" && <p className="text-sm text-terracota" role="alert">{msg}</p>}
      <button disabled={state === "sending"} className="w-full rounded-full bg-terracota py-3 font-extrabold text-creme disabled:opacity-60">{state === "sending" ? "Enviando..." : "Enviar mensagem"}</button>
    </form>
  );
}
