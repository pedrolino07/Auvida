"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import { btn, input } from "./ui";
export function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="space-y-4">
      <label className="block text-sm font-bold">E-mail<input name="email" type="email" required autoComplete="username" className={input} /></label>
      <label className="block text-sm font-bold">Senha<input name="password" type="password" required autoComplete="current-password" className={input} /></label>
      {state?.error && <p className="text-sm text-terracota" role="alert">{state.error}</p>}
      <button disabled={pending} className={`${btn} w-full py-3`}>{pending ? "Entrando..." : "Entrar"}</button>
    </form>
  );
}
