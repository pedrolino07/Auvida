import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contact";
import { supabaseAdmin } from "@/lib/database/supabase-server";

// Limite simples por IP (5 mensagens por 10 min). Em hospedagem serverless é uma proteção básica;
// a proteção forte (CAPTCHA/limite global) entra na ETAPA 5.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now); hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconhecido";
  if (limited(ip)) return NextResponse.json({ error: "Muitas tentativas. Aguarde alguns minutos." }, { status: 429 });
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Dados inválidos." }, { status: 400 }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Confira os campos e tente de novo." }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true }); // robô: finge sucesso e descarta
  try {
    const { website: _ignorado, ...dados } = parsed.data;
    const { error } = await supabaseAdmin().from("contact_messages").insert(dados);
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Não foi possível enviar agora. Tente mais tarde." }, { status: 503 });
  }
}
