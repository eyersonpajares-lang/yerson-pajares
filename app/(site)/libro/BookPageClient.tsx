"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { book } from "@/lib/data/book";
import { settings } from "@/lib/data/settings";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { BuyButtons } from "@/components/book/BuyButtons";

function chapterOffset(partIndex: number) {
  return book.parts.slice(0, partIndex).reduce((n, p) => n + p.chapters.length, 0);
}

export function BookPageClient({ mpEnabled = false }: { mpEnabled?: boolean }) {
  const { t, pick, pickList } = useLanguage();

  return (
    <>
      <section className="py-16 md:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <Reveal className="mx-auto w-full max-w-xs md:order-2 md:max-w-sm">
            <Image
              src={book.cover}
              alt={book.title}
              width={1200}
              height={1800}
              priority
              sizes="(min-width: 768px) 384px, 320px"
              className="h-auto w-full shadow-[0_30px_60px_-25px_rgb(15_42_48/0.55)]"
            />
          </Reveal>

          <Reveal className="md:order-1">
            <Kicker>{t.book.kicker} · {t.book.format}</Kicker>
            <h1 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              {book.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{book.subtitle}</p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-4xl">{book.price}</span>
              <span className="text-sm text-muted">≈ {book.priceLocal}</span>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {pickList(book.facts).map((fact) => (
                <li key={fact} className="border border-line bg-paper-dim px-3 py-1 font-mono text-xs text-ink-soft">
                  {fact}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <BuyButtons mpEnabled={mpEnabled} />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line bg-paper-dim py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="font-display text-2xl leading-snug tracking-tight md:text-3xl">
              {pick(book.pitch)}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <Kicker>{t.book.forWho}</Kicker>
            <ul className="mt-6 space-y-3">
              {pickList(book.audience).map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink-soft">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent-bright" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line py-16 md:py-24">
        <Container>
          <Reveal>
            <Kicker>{t.book.contents}</Kicker>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {book.parts.map((part, i) => (
              <Reveal key={part.title.es} delay={i * 80}>
                <div className="h-full border border-line border-t-2 border-t-accent-bright bg-paper p-7">
                  <h3 className="font-display text-xl leading-snug tracking-tight">{pick(part.title)}</h3>
                  <ol className="mt-5 space-y-2.5">
                    {part.chapters.map((chapter, j) => (
                      <li key={chapter} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                        <span className="w-5 shrink-0 font-mono text-accent">
                          {chapterOffset(i) + j + 1}
                        </span>
                        {chapter}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <h3 className="font-display text-xl tracking-tight">{t.book.extrasTitle}</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {pickList(book.extras).map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-soft">
                  <span aria-hidden="true" className="text-accent">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line bg-paper-dim py-16 md:py-24">
        <Container className="max-w-3xl">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <Image
              src="/images/yerson-pajares.png"
              alt={settings.displayName}
              width={88}
              height={88}
              className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-accent-bright ring-offset-2 ring-offset-paper-dim"
            />
            <div>
              <Kicker>{t.book.authorTitle}</Kicker>
              <p className="mt-3 font-display text-2xl">{settings.displayName}</p>
              <p className="mt-3 leading-relaxed text-ink-soft">{t.book.authorText}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="deep-band relative overflow-hidden py-20 text-on-deep md:py-28">
        <Container className="max-w-3xl">
          <Reveal>
            <h2 className="font-display text-4xl tracking-tight md:text-5xl">{t.book.ctaTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed text-on-deep-muted">{t.book.ctaText}</p>
            <div className="mt-10">
              <BuyButtons onDark mpEnabled={mpEnabled} />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
