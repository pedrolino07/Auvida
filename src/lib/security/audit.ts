import { headers } from "next/headers";
import { supabaseAdmin } from "@/lib/database/supabase-server";
// Registra eventos importantes (login, alterações) na tabela audit_log. Nunca derruba a ação se falhar.
export async function audit(event: string, detail: Record<string, unknown> = {}) {
  try {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    await supabaseAdmin().from("audit_log").insert({ event, detail, ip });
  } catch { /* sem log, mas a ação continua */ }
}
