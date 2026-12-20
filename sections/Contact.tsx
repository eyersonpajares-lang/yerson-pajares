"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCv } from "@/lib/cv/CvProvider";
import { settings } from "@/lib/data/settings";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Contact() {
  const { t, lang } = useLanguage();
  const cvUrls = useCv();
  const cvHref = cvUrls[lang] ? `${cvUrls[lang]}?download` : settings.cv[lang];

  return (
    <section id="contact" className="deep-band relative overflow-hidden py-24 text-on-deep md:py-32">
      <Container>
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-3">
            <Image
              src="/images/yerson-pajares.png"
              alt={settings.displayName}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-accent-bright ring-offset-2 ring-offset-deep"
            />
            <p className="font-mono text-xs uppercase tracking-wide text-on-deep-muted">
              {settings.displayName}
            </p>
          </div>

          <h2 className="mt-6 font-display text-5xl tracking-tight sm:text-6xl md:text-7xl">
            {t.contact.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-on-deep-muted">
            {t.contact.text}
            <br />
            {t.contact.text2}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={`mailto:${settings.email}`} variant="primary">
              {t.contact.email} →
            </Button>
            <Button href={settings.linkedinUrl} variant="secondaryOnDark" external>
              {t.contact.linkedin}
            </Button>
            <Button href={cvHref} variant="ghostOnDark" external>
              {t.contact.cv} ↓
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
