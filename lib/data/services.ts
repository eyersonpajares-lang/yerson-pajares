import type { Localized, LocalizedList } from "@/types/content";

export type Service = {
  slug: string;
  title: Localized;
  summary: Localized;
  /** What the engagement covers, as short bullet points. */
  includes: LocalizedList;
  /** Who it's for — one line. */
  forWho: Localized;
  tags: string[];
};

export const services: Service[] = [
  {
    slug: "project-controls",
    title: {
      es: "Asesoría en Project Controls y Planificación",
      en: "Project Controls & Planning Consulting",
    },
    summary: {
      es: "Armo o pongo al día el cronograma y el control de avance de tu obra para que sepas dónde estás, qué viene y qué hacer si te atrasas.",
      en: "I build or update your project's schedule and progress control so you know where you stand, what's coming and what to do if you fall behind.",
    },
    includes: {
      es: [
        "Cronogramas en Primavera P6: línea base, actualizaciones y ruta crítica",
        "Planes de recuperación cuando la obra va atrasada",
        "Control de avance: planilla diaria, curva S, 3WLA y PPC",
        "Informes semanales y reportes para el cliente",
        "Sustento de plazos y análisis de impacto (TIA)",
      ],
      en: [
        "Primavera P6 schedules: baseline, updates and critical path",
        "Recovery plans when the project is running late",
        "Progress control: daily tracking, S-curves, 3WLA and PPC",
        "Weekly reports and client-ready reporting",
        "Time-extension support and Time Impact Analysis",
      ],
    },
    forWho: {
      es: "Contratistas, residentes y equipos de obra que necesitan ordenar su planificación.",
      en: "Contractors, site managers and project teams who need their planning in order.",
    },
    tags: ["Primavera P6", "CPM", "Recovery Plans", "3WLA / PPC", "S-Curves"],
  },
  {
    slug: "ai-project-management",
    title: {
      es: "Asesoría para implementar IA en la gestión de proyectos",
      en: "AI for Project Management Consulting",
    },
    summary: {
      es: "Te ayudo a meter IA en el día a día del proyecto: menos tiempo armando reportes a mano y más tiempo tomando decisiones.",
      en: "I help you bring AI into the project's day-to-day: less time building reports by hand, more time making decisions.",
    },
    includes: {
      es: [
        "Diagnóstico de qué procesos del proyecto conviene automatizar",
        "Reportes diarios generados desde WhatsApp, fotos y tareos",
        "Registro y seguimiento automático de correos relevantes",
        "Agentes de IA (Claude) para planificación y control",
        "Capacitación al equipo para que lo use y lo mantenga",
      ],
      en: [
        "Assessment of which project processes are worth automating",
        "Daily reports generated from WhatsApp, photos and timesheets",
        "Automatic logging and follow-up of relevant emails",
        "AI agents (Claude) for planning and project controls",
        "Team training so they can use and maintain it",
      ],
    },
    forWho: {
      es: "Empresas y equipos de proyecto que quieren usar IA sin perder el control de su información.",
      en: "Companies and project teams who want to use AI without losing control of their information.",
    },
    tags: ["AI", "Claude", "Automation", "AI Agents", "Reporting"],
  },
];
