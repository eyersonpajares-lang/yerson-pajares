import type { Localized, LocalizedList } from "@/types/content";
import { settings } from "@/lib/data/settings";

/**
 * The e-book Yerson sells from the site.
 *
 * To start selling through Hotmart, Gumroad or similar, set
 * NEXT_PUBLIC_BOOK_CHECKOUT_URL in Vercel to the product's checkout link.
 * Until then, the buy button opens WhatsApp with a pre-filled message so
 * he can take payment by Yape/Plin/transfer and send the PDF by hand.
 */
const whatsappText = encodeURIComponent(
  'Hola Yerson, quiero comprar el libro "El viaje de la información en obra". ¿Cómo hago el pago?'
);

const checkoutUrl = process.env.NEXT_PUBLIC_BOOK_CHECKOUT_URL?.trim();

export const book = {
  slug: "el-viaje-de-la-informacion-en-obra",
  title: "El viaje de la información en obra",
  subtitle:
    "Cómo aplicar IA para que cada dato llegue del campo a la actividad que lo necesita, antes de que se vuelva restricción",
  cover: "/libro/portada.png",
  sample: "/libro/muestra-el-viaje-de-la-informacion-en-obra.pdf",
  price: "US$ 12",
  /** Shown next to the price for buyers in Peru. */
  priceLocal: "S/ 45",
  checkoutUrl: checkoutUrl || `https://wa.me/${settings.phoneHref.replace("+", "")}?text=${whatsappText}`,
  /** true when buying goes through a store (Hotmart, Gumroad…), false while it goes through WhatsApp. */
  hasStore: Boolean(checkoutUrl),
  facts: {
    es: ["82 páginas", "12 capítulos", "12 diagramas", "4 plantillas", "PDF · descarga inmediata"],
    en: ["82 pages", "12 chapters", "12 diagrams", "4 templates", "PDF · in Spanish"],
  } satisfies LocalizedList,
  pitch: {
    es: "Casi ninguna restricción aparece de la nada. Alguien la vio antes, la reportó, y el dato se quedó quieto en un chat, en un Excel o en el informe de otra área. Este libro trata de ese viaje: cómo hacer que la información llegue a tiempo a la actividad que la necesita, con métodos que ya conoces y con IA que recuerda por ti.",
    en: "Almost no constraint comes out of nowhere. Someone saw it, reported it, and the data sat still in a chat, a spreadsheet or another team's report. This book is about that journey: getting information to the activity that needs it in time, with methods you already know and AI that remembers for you.",
  } satisfies Localized,
  audience: {
    es: [
      "Ingenieros de campo y residentes de obra",
      "Planners y equipos de control de proyectos",
      "Oficina técnica y supervisión",
      "No necesitas saber programar ni haber usado IA antes",
    ],
    en: [
      "Field engineers and site managers",
      "Planners and project controls teams",
      "Technical office and supervision",
      "No coding or prior AI experience needed",
    ],
  } satisfies LocalizedList,
  parts: [
    {
      title: { es: "Parte I. Dónde nace y dónde se estanca", en: "Part I. Where it's born and where it gets stuck" },
      chapters: [
        "La información nace en campo",
        "El chat como reporte diario",
        "Cada área guarda su versión",
        "Somos frágiles",
      ],
    },
    {
      title: { es: "Parte II. Darle cauce: el método", en: "Part II. Giving it a path: the method" },
      chapters: [
        "Del hecho a la restricción",
        "La WBS que refleja la obra",
        "Reportes que se pueden usar",
        "Mirar tres semanas adelante",
        "El informe semanal como cierre del ciclo",
      ],
    },
    {
      title: {
        es: "Parte III. Un sistema que recuerde por ti, aplicando IA",
        en: "Part III. A system that remembers for you, using AI",
      },
      chapters: [
        "Construir el sistema, no adaptarse a uno",
        "Avisos que insisten",
        "La información donde la gente ya mira",
      ],
    },
  ],
  extras: {
    es: [
      "Plantilla de registro diario por frente",
      "Plantilla de matriz de restricciones",
      "Plantilla de 3WLA y PPC",
      "Guía paso a paso para tu primer sistema de avisos",
    ],
    en: [
      "Daily log template per work front",
      "Constraint matrix template",
      "3-week lookahead and PPC template",
      "Step-by-step guide to your first alert system",
    ],
  } satisfies LocalizedList,
};
