"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { settings } from "@/lib/data/settings";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-on-deep/10 bg-deep text-on-deep">
      <Container className="flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl">{settings.displayName}</p>
          <p className="mt-1 text-sm text-on-deep-muted">{settings.positioning}</p>
        </div>

        <div className="flex flex-col gap-x-6 gap-y-2 text-sm md:items-end">
          <a
            href={settings.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-deep-muted transition-colors hover:text-accent-bright"
          >
            LinkedIn
          </a>
          <a href={`mailto:${settings.email}`} className="text-on-deep-muted transition-colors hover:text-accent-bright">
            {settings.email}
          </a>
          <a href={`tel:${settings.phoneHref}`} className="text-on-deep-muted transition-colors hover:text-accent-bright">
            {settings.phone}
          </a>
        </div>

        <div className="text-xs text-on-deep-muted md:text-right">
          <p>{t.footer.tagline}</p>
          <p className="mt-1">© {year} {settings.displayName}</p>
        </div>
      </Container>
    </footer>
  );
}
