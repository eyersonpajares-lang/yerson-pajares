"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { book } from "@/lib/data/book";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";
import { MercadoPagoButton } from "@/components/book/BuyButtons";

export function ThanksClient({
  result,
  paymentId,
  downloadUrl,
  errorCode = null,
}: {
  result: "approved" | "pending" | "failed";
  paymentId: string | null;
  downloadUrl: string | null;
  errorCode?: string | null;
}) {
  const { t } = useLanguage();
  const th = t.book.thanks;

  const whatsappText = encodeURIComponent(
    `Hola Yerson, compré el libro "${book.title}" por Mercado Pago${paymentId ? ` (operación ${paymentId})` : ""}.`
  );
  const whatsappUrl = book.whatsappUrl.replace(/text=.*$/, `text=${whatsappText}`);

  const title =
    result === "approved" ? th.approvedTitle : result === "pending" ? th.pendingTitle : th.failedTitle;
  const text =
    result === "approved"
      ? downloadUrl
        ? th.approvedText
        : th.noLinkText
      : result === "pending"
        ? th.pendingText
        : th.failedText;

  return (
    <section className="py-20 md:py-32">
      <Container className="max-w-2xl">
        <Kicker>{book.title}</Kicker>
        <h1 className="mt-5 font-display text-4xl tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">{text}</p>
        {errorCode && (
          <p className="mt-3 font-mono text-xs text-muted">
            {th.errorCode}: {errorCode}
          </p>
        )}
        {paymentId && (
          <p className="mt-3 font-mono text-xs text-muted">
            {th.operation}: {paymentId}
          </p>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {result === "approved" && downloadUrl && (
            <Button href={downloadUrl} variant="primary" external>
              {th.download} ↓
            </Button>
          )}
          {result === "failed" && <MercadoPagoButton label={`${th.retry} →`} />}
          <Button
            href={whatsappUrl}
            variant={result === "approved" && downloadUrl ? "ghost" : "secondary"}
            external
          >
            {th.whatsapp} →
          </Button>
        </div>
      </Container>
    </section>
  );
}
