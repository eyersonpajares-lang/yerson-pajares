"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Experience } from "@/types/content";
import { ArrowGlyph } from "@/components/ui/ArrowGlyph";

export function ExperienceCard({
  experience,
  onExplore,
  exploreLabel,
}: {
  experience: Experience;
  onExplore: () => void;
  exploreLabel: string;
}) {
  const { pick } = useLanguage();
  const blurb = experience.context ?? experience.highlight;

  return (
    <button
      type="button"
      onClick={onExplore}
      className="group relative block h-full w-full overflow-hidden border border-line border-t-2 border-t-deep-soft bg-paper p-7 text-left shadow-[0_1px_0_rgb(22_20_15/0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_18px_40px_-20px_rgb(15_42_48/0.35)] md:p-9"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-bright transition-transform duration-500 group-hover:scale-x-100"
      />
      <p className="font-mono text-xs uppercase tracking-wide text-muted">
        {pick(experience.period)}
      </p>
      <h3 className="mt-2 font-display text-2xl tracking-tight md:text-3xl">
        {experience.project ? pick(experience.project) : experience.company}
      </h3>
      {experience.project && (
        <p className="mt-1 text-sm text-ink-soft">{experience.company}</p>
      )}
      <p className="mt-1 font-mono text-xs uppercase tracking-wide text-accent">
        {pick(experience.role)}
      </p>
      {blurb && (
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">{pick(blurb)}</p>
      )}
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
        {experience.tags.slice(0, 5).map((tag) => (
          <span key={tag} className="font-mono text-xs uppercase tracking-wide text-deep-soft/80">
            {tag}
          </span>
        ))}
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium underline decoration-line underline-offset-4 group-hover:decoration-accent">
        {exploreLabel} <ArrowGlyph>→</ArrowGlyph>
      </span>
    </button>
  );
}
