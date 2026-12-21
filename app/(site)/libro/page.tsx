import type { Metadata } from "next";
import { book } from "@/lib/data/book";
import { isMercadoPagoEnabled } from "@/lib/payments/mercadopago";
import { BookPageClient } from "./BookPageClient";

export const metadata: Metadata = {
  title: `${book.title} — Libro de Yerson Pajares`,
  description: book.subtitle,
  openGraph: {
    title: book.title,
    description: book.subtitle,
    images: [{ url: book.cover, width: 1200, height: 1800, alt: book.title }],
  },
};

export default function BookPage() {
  return <BookPageClient mpEnabled={isMercadoPagoEnabled()} />;
}
