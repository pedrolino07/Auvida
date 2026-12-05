// CONTRATO que toda gateway precisa seguir. Para trocar de gateway, crie outro arquivo
// nesta pasta que implemente "PaymentProvider" e escolha-o em PAYMENT_PROVIDER (.env).
export type PaymentStatus = "pending" | "approved" | "refused" | "expired" | "refunded";

export interface CreateChargeInput {
  donationId: string;     // nosso identificador único
  amountCents: number;    // sempre em centavos
  method: "pix" | "card";
  donorName?: string;
  donorEmail?: string;
}
export interface CreateChargeResult {
  providerTransactionId: string;
  status: PaymentStatus;
  pixQrCode?: string;
  pixCopyPaste?: string;
  checkoutUrl?: string;
}
export interface WebhookResult {
  eventId: string;        // usado para evitar processar o mesmo evento duas vezes
  providerTransactionId: string;
  status: PaymentStatus;
  feeCents?: number;
}
export interface PaymentProvider {
  name: string;
  createCharge(input: CreateChargeInput): Promise<CreateChargeResult>;
  // Deve VALIDAR a assinatura do webhook e lançar erro se for falsa.
  parseWebhook(rawBody: string, headers: Headers): Promise<WebhookResult>;
  refund?(providerTransactionId: string): Promise<void>;
}
