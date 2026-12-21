"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { book } from "@/lib/data/book";
import { Button } from "@/components/ui/Button";
import { withArrowNudge } from "@/components/ui/ArrowGlyph";

export const CHECKOUT_ACTION = "/api/libro/checkout";

export function MercadoPagoButton({ label }: { label: string }) {
  return (
    <form action={CHECKOUT_ACTION} method="post">
      <button
        type="submit"
        className="group inline-flex items-center gap-2 border border-accent bg-accent px-5 py-3 text-sm font-medium tracking-wide text-paper shadow-[0_8px_24px_-12px_rgb(156_74_36/0.7)] transition-colors hover:border-accent-bright hover:bg-accent-bright"
      >
        {withArrowNudge(label)}
      </button>
    </form>
  );
}

export function BuyButtons({
  onDark = false,
  mpEnabled = false,
}: {
  onDark?: boolean;
  mpEnabled?: boolean;
}) {
  const { t } = useLanguage();
  const muted = onDark ? "text-on-deep-muted" : "text-muted";
  const link = onDark
    ? "underline decoration-on-deep/30 underline-offset-4 hover:decoration-accent-bright"
    : "underline decoration-line underline-offset-4 hover:decoration-accent";

  const primary = mpEnabled ? (
    <MercadoPagoButton label={`${t.book.mpBuy} · ${book.priceLocal} →`} />
  ) : book.storeUrl ? (
    <Button href={book.storeUrl} variant="primary" external>
      {t.book.buy} · {book.price} →
    </Button>
  ) : book.amazonUrl ? (
    <Button href={book.amazonUrl} variant="primary" external>
      {t.book.amazonBuy} →
    </Button>
  ) : (
    <Button href={book.whatsappUrl} variant="primary" external>
      {t.book.buyWhatsapp} · {book.price} →
    </Button>
  );

  const amazonIsSecondary = Boolean(book.amazonUrl) && (mpEnabled || Boolean(book.storeUrl));
  const secondaryVariant = onDark ? "secondaryOnDark" : "secondary";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        {primary}
        {amazonIsSecondary && book.amazonUrl && (
          <Button href={book.amazonUrl} variant={secondaryVariant} external>
            {t.book.amazonBuy} ↗
          </Button>
        )}
        <Button
          href={book.sample}
          variant={secondaryVariant}
          external
          download
        >
          {t.book.sample} ↓
        </Button>
      </div>
      <p className={`mt-4 text-sm ${muted}`}>
        {mpEnabled
          ? t.book.mpNote
          : book.storeUrl
            ? t.book.storeNote
            : book.amazonUrl
              ? t.book.amazonNote
              : t.book.payNote}
      </p>
      <div
        className={
          onDark
            ? "mt-6 max-w-md border border-on-deep/20 bg-deep-soft/60 p-5"
            : "mt-6 max-w-md border border-line border-l-2 border-l-accent-bright bg-paper-dim p-5"
        }
      >
        <p className={`font-mono text-xs uppercase tracking-[0.2em] ${onDark ? "text-accent-bright" : "text-accent"}`}>
          {t.book.yapeTitle} · {book.priceLocal}
        </p>
        <p className="mt-3 font-display text-3xl tracking-tight">{book.yape.number}</p>
        <p className={`mt-1 text-sm ${muted}`}>
          {t.book.yapeHolder} {book.yape.holder}
        </p>
        <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{t.book.yapeSteps}</p>
        <a
          href={book.yape.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-3 inline-block text-sm font-medium ${link}`}
        >
          {t.book.yapeSend} →
        </a>
      </div>
    </div>
  );
}
