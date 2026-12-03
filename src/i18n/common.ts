import type { Locale } from "@/i18n/config";

/** Textos cortos que se repiten en varias partes de la web. */
const es = {
  backHome: "Volver al inicio",
  quoteMessage: "Hola Garcia Travel, me gustaría cotizar un viaje.",
  whatsappCta: "Escribir por WhatsApp",
  leaveReview: "Déjanos tu reseña",
  country: "República Dominicana",
  officeHours: "Oficina: lunes a sábado, de 8:00 a. m. a 6:00 p. m.",
  onlineHours: "Por WhatsApp y redes: todos los días, a cualquier hora",
  /** Nombre del otro idioma en el selector. */
  switchLabel: "English",
  switchShort: "EN",
  switchAria: "Ver esta página en inglés",
};

export type CommonCopy = typeof es;

const en: CommonCopy = {
  backHome: "Back to home",
  quoteMessage: "Hi Garcia Travel, I'd like to get a quote for a trip.",
  whatsappCta: "Message us on WhatsApp",
  leaveReview: "Leave us a review",
  country: "Dominican Republic",
  officeHours: "Office: Monday to Saturday, 8:00 a.m. to 6:00 p.m.",
  onlineHours: "On WhatsApp and social media: every day, any time",
  switchLabel: "Español",
  switchShort: "ES",
  switchAria: "Ver esta página en español",
};

export const commonCopy: Record<Locale, CommonCopy> = { es, en };
