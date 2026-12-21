"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { book } from "@/lib/data/book";
import { Button } from "@/components/ui/Button";

export function BuyButtons({ onDark = false }: { onDark?: boolean }) {
  const { t } = useLanguage();

  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <Button href={book.checkoutUrl} variant="primary" external>
          {book.hasStore ? t.book.buy : t.book.buyWhatsapp} · {book.price} →
        </Button>
        <Button
          href={book.sample}
          variant={onDark ? "secondaryOnDark" : "secondary"}
          external
          download
        >
          {t.book.sample} ↓
        </Button>
      </div>
      <p className={onDark ? "mt-4 text-sm text-on-deep-muted" : "mt-4 text-sm text-muted"}>
        {book.hasStore ? t.book.storeNote : t.book.payNote}
      </p>
    </div>
  );
}
