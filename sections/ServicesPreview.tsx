"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { services } from "@/lib/data/services";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function ServicesPreview() {
  const { t, pick } = useLanguage();

  return (
    <section id="services" className="border-t border-line py-20 md:py-28">
      <Container>
        <Reveal>
          <Kicker>{t.services.kicker}</Kicker>
          <h2 className="mt-4 font-display text-4xl tracking-tight md:text-5xl">
            {t.services.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {t.services.description}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 80}>
              <Link
                href={`/services#${service.slug}`}
                className="group flex h-full flex-col border-t border-ink pt-6"
              >
                <p className="font-mono text-xs uppercase tracking-wide text-muted">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-2xl leading-snug tracking-tight group-hover:text-accent">
                  {pick(service.title)}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {pick(service.summary)}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-wrap items-center gap-6">
          <Button href="/services#book" variant="primary">
            {t.services.book} →
          </Button>
          <Button href="/services" variant="ghost">
            {t.services.viewAll} →
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
