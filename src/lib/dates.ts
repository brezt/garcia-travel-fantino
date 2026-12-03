import type { Locale } from "@/i18n/config";

const formatters: Record<Locale, Intl.DateTimeFormat> = {
  es: new Intl.DateTimeFormat("es-DO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Santo_Domingo",
  }),
  en: new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Santo_Domingo",
  }),
};

export const formatDate = (isoDate: string, locale: Locale = "es") => formatters[locale].format(new Date(isoDate));
