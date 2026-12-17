"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { services } from "@/lib/data/services";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { BookingForm } from "@/components/services/BookingForm";

export function ServicesClient() {
  const { t, pick, pickList } = useLanguage();

  return (
    <div className="py-20 md:py-28">
      <Container>
        <Reveal>
          <Kicker>{t.services.kicker}</Kicker>
          <h1 className="mt-4 font-display text-5xl tracking-tight md:text-6xl">
            {t.services.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {t.services.description}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 80} className="h-full">
              <article id={service.slug} className="flex h-full flex-col bg-paper p-8 md:p-10">
                <p className="font-mono text-xs uppercase tracking-wide text-muted">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-3xl leading-tight tracking-tight">
                  {pick(service.title)}
                </h2>
                <p className="mt-4 leading-relaxed text-ink-soft">{pick(service.summary)}</p>

                <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {t.services.includes}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
                  {pickList(service.includes).map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden className="text-accent">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {t.services.forWho}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {pick(service.forWho)}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <Button href="#book" variant="secondary">
                    {t.services.book} →
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <section id="book" className="mt-24 grid scroll-mt-28 gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <Reveal>
            <Kicker>{t.services.formKicker}</Kicker>
            <h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">
              {t.services.formTitle}
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{t.services.formText}</p>
          </Reveal>
          <Reveal delay={80}>
            <BookingForm />
          </Reveal>
        </section>
      </Container>
    </div>
  );
}
