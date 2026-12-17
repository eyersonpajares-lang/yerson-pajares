"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { settings } from "@/lib/data/settings";
import { services } from "@/lib/data/services";

type Channel = "whatsapp" | "email";

const inputClass =
  "mt-2 w-full border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none";

/**
 * No backend: the form composes a pre-filled WhatsApp or email message
 * with what the visitor typed, so inquiries land where Yerson already works.
 */
export function BookingForm() {
  const { t, pick } = useLanguage();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(services[0].slug);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const serviceLabel = () => {
    const match = services.find((s) => s.slug === service);
    return match ? pick(match.title) : t.services.serviceOther;
  };

  const send = (channel: Channel) => {
    if (!name.trim() || !message.trim()) {
      setError(true);
      return;
    }
    setError(false);

    const intro = company.trim()
      ? `${t.services.greeting} ${name.trim()} ${t.services.from} ${company.trim()}.`
      : `${t.services.greeting} ${name.trim()}.`;
    const body = `${intro}\n${t.services.interestedIn} ${serviceLabel()}\n\n${message.trim()}`;

    const url =
      channel === "whatsapp"
        ? `https://wa.me/${settings.phoneHref.replace("+", "")}?text=${encodeURIComponent(body)}`
        : `mailto:${settings.email}?subject=${encodeURIComponent(
            `${t.services.emailSubject}: ${serviceLabel()}`
          )}&body=${encodeURIComponent(body)}`;

    if (channel === "whatsapp") {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = url;
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send("whatsapp");
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block text-sm font-medium">
          {t.services.name}
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </label>
        <label className="block text-sm font-medium">
          {t.services.company}
          <input
            type="text"
            name="company"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <label className="block text-sm font-medium">
        {t.services.service}
        <select
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={inputClass}
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {pick(s.title)}
            </option>
          ))}
          <option value="other">{t.services.serviceOther}</option>
        </select>
      </label>

      <label className="block text-sm font-medium">
        {t.services.message}
        <textarea
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.services.messagePlaceholder}
          className={inputClass}
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-accent">
          {t.services.required}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-ink-soft"
        >
          {t.services.sendWhatsapp} →
        </button>
        <button
          type="button"
          onClick={() => send("email")}
          className="inline-flex items-center gap-2 border border-ink px-5 py-3 text-sm font-medium tracking-wide text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          {t.services.sendEmail}
        </button>
      </div>
    </form>
  );
}
