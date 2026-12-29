/**
 * Mercado Pago Checkout Pro, called with plain fetch (no SDK).
 *
 * Needs MERCADOPAGO_ACCESS_TOKEN (Vercel env, server-only): the production
 * Access Token from mercadopago.com.pe/developers → Tus integraciones →
 * your app → Credenciales de producción.
 */
const API = "https://api.mercadopago.com";

function token() {
  return process.env.MERCADOPAGO_ACCESS_TOKEN?.trim() || "";
}

export function isMercadoPagoEnabled() {
  return token() !== "";
}

type PreferenceInput = {
  title: string;
  description: string;
  unitPrice: number;
  currency: string;
  pictureUrl: string;
  externalReference: string;
  successUrl: string;
  failureUrl: string;
  pendingUrl: string;
};

/** Mercado Pago rejected the request. `code` is safe to show: HTTP status + MP's short error name. */
export class MercadoPagoError extends Error {
  constructor(
    public status: number,
    public mpError: string
  ) {
    super(`Mercado Pago preference failed: ${status} ${mpError}`);
  }

  get code() {
    return `${this.status}${this.mpError ? `-${this.mpError}` : ""}`;
  }
}

export async function createPreference(input: PreferenceInput): Promise<string> {
  const res = await fetch(`${API}/checkout/preferences`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      items: [
        {
          id: input.externalReference,
          title: input.title,
          description: input.description,
          picture_url: input.pictureUrl,
          category_id: "learnings",
          quantity: 1,
          currency_id: input.currency,
          unit_price: input.unitPrice,
        },
      ],
      external_reference: input.externalReference,
      back_urls: {
        success: input.successUrl,
        failure: input.failureUrl,
        pending: input.pendingUrl,
      },
      auto_return: "approved",
      statement_descriptor: "YERSON PAJARES",
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`Mercado Pago preference failed: ${res.status} ${body}`);
    let mpError = "";
    try {
      const parsed = JSON.parse(body) as { error?: string; message?: string };
      mpError = String(parsed.error || parsed.message || "");
    } catch {}
    throw new MercadoPagoError(res.status, mpError.toLowerCase().replace(/[^a-z0-9_]+/g, "_").slice(0, 40));
  }
  const data = (await res.json()) as { init_point?: string };
  if (!data.init_point) throw new Error("Mercado Pago preference has no init_point");
  return data.init_point;
}

export type PaymentCheck = "approved" | "pending" | "rejected" | "unknown";

/** Looks the payment up on Mercado Pago, never trusting the query string alone. */
export async function checkPayment(
  paymentId: string,
  expected: { externalReference: string; amount: number; currency: string }
): Promise<PaymentCheck> {
  if (!/^\d+$/.test(paymentId) || !isMercadoPagoEnabled()) return "unknown";

  const res = await fetch(`${API}/v1/payments/${paymentId}`, {
    headers: { Authorization: `Bearer ${token()}` },
    cache: "no-store",
  });
  if (!res.ok) return "unknown";

  const p = (await res.json()) as {
    status?: string;
    external_reference?: string;
    transaction_amount?: number;
    currency_id?: string;
  };

  if (p.external_reference !== expected.externalReference) return "unknown";
  if (p.status === "approved") {
    const paidEnough =
      p.currency_id === expected.currency && (p.transaction_amount ?? 0) >= expected.amount;
    return paidEnough ? "approved" : "unknown";
  }
  if (p.status === "pending" || p.status === "in_process" || p.status === "authorized") return "pending";
  if (p.status === "rejected" || p.status === "cancelled") return "rejected";
  return "unknown";
}
