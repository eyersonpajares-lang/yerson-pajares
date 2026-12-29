import type { NextRequest } from "next/server";
import { book } from "@/lib/data/book";
import { createPreference, isMercadoPagoEnabled, MercadoPagoError } from "@/lib/payments/mercadopago";

/**
 * POST from the "Comprar con Mercado Pago" form: creates a Checkout Pro
 * preference for the book and sends the buyer to Mercado Pago.
 * POST (not GET) so crawlers and link prefetching never create preferences.
 */
export async function POST(request: NextRequest) {
  const origin = request.nextUrl.origin;

  if (!isMercadoPagoEnabled()) {
    return Response.redirect(book.whatsappUrl, 303);
  }

  try {
    const thanks = `${origin}/libro/gracias`;
    const initPoint = await createPreference({
      title: book.title,
      description: "E-book en PDF",
      unitPrice: book.charge.amount,
      currency: book.charge.currency,
      pictureUrl: `${origin}${book.cover}`,
      externalReference: book.slug,
      successUrl: thanks,
      failureUrl: `${thanks}?status=failure`,
      pendingUrl: `${thanks}?status=pending`,
    });
    return Response.redirect(initPoint, 303);
  } catch (error) {
    console.error(error);
    // A short code (e.g. 401-unauthorized) so a failed setup can be diagnosed from the page.
    const code = error instanceof MercadoPagoError ? error.code : "network";
    return Response.redirect(`${origin}/libro/gracias?status=failure&code=${encodeURIComponent(code)}`, 303);
  }
}
