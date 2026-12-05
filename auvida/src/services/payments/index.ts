import type { PaymentProvider } from "./types";
// Aqui você registra o adaptador da sua gateway (criado na ETAPA 7).
const providers: Record<string, () => PaymentProvider> = {};
export function getPaymentProvider(): PaymentProvider {
  const name = process.env.PAYMENT_PROVIDER ?? "";
  const factory = providers[name];
  if (!factory) throw new Error("Gateway de pagamento não configurada (PAYMENT_PROVIDER).");
  return factory();
}
