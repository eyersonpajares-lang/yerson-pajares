"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { book } from "@/lib/data/book";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BuyButtons } from "@/components/book/BuyButtons";

export function BookPromo({ mpEnabled = false }: { mpEnabled?: boolean }) {
  const { t, pick, pickList } = useLanguage();

  return (
    <section id="libro" className="border-t border-line py-20 md:py-28">
      <Container className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <Reveal className="mx-auto w-full max-w-xs md:max-w-sm">
          <a href="/libro" aria-label={book.title}>
            <Image
              src={book.cover}
              alt={book.title}
              width={1200}
              height={1800}
              sizes="(min-width: 768px) 384px, 320px"
              className="h-auto w-full shadow-[0_30px_60px_-25px_rgb(15_42_48/0.55)] transition-transform duration-300 hover:-translate-y-1"
            />
          </a>
        </Reveal>

        <Reveal delay={80}>
          <Kicker>{t.book.kicker}</Kicker>
          <h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">
            {t.book.homeTitle}
          </h2>
          <p className="mt-4 font-display text-xl italic text-ink-soft">{book.title}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">{pick(book.pitch)}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {pickList(book.facts).map((fact) => (
              <li key={fact} className="border border-line bg-paper-dim px-3 py-1 font-mono text-xs text-ink-soft">
                {fact}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <BuyButtons mpEnabled={mpEnabled} />
          </div>

          <div className="mt-6">
            <Button href="/libro" variant="ghost">
              {t.book.learnMore} →
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
