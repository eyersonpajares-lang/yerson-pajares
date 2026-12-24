import type { Metadata } from "next";
import { book } from "@/lib/data/book";
import { checkPayment, type PaymentCheck } from "@/lib/payments/mercadopago";
import { ThanksClient } from "./ThanksClient";

export const metadata: Metadata = {
  title: "Gracias por tu compra",
  robots: { index: false, follow: false },
};

export default async function ThanksPage(props: PageProps<"/libro/gracias">) {
  const params = await props.searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const paymentId = one(params.payment_id) || one(params.collection_id);
  const statusHint = one(params.status) || one(params.collection_status);
  const errorCode = one(params.code).replace(/[^a-z0-9_-]/gi, "").slice(0, 48) || null;

  let result: PaymentCheck = "unknown";
  if (paymentId) {
    result = await checkPayment(paymentId, {
      externalReference: book.slug,
      amount: book.charge.amount,
      currency: book.charge.currency,
    });
  }
  if (result === "unknown") {
    result = statusHint === "pending" || statusHint === "in_process" ? "pending" : "rejected";
  }

  // The download link is only ever sent to the browser after Mercado Pago confirms the payment.
  const downloadUrl = result === "approved" ? process.env.BOOK_DOWNLOAD_URL?.trim() || null : null;

  return (
    <ThanksClient
      result={result === "approved" ? "approved" : result === "pending" ? "pending" : "failed"}
      paymentId={/^\d+$/.test(paymentId) ? paymentId : null}
      downloadUrl={downloadUrl}
      errorCode={result === "approved" ? null : errorCode}
    />
  );
}
