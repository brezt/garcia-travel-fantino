import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";
import { htmlLang, localizePath, ogLocale, type Locale } from "@/i18n/config";

type PageMetadataOptions = {
  /** Título de la página (sin el nombre de la agencia, se añade solo). */
  title: string;
  description: string;
  /** Ruta de la página en español, por ejemplo "/nosotros" (la inglesa se calcula sola). */
  path: string;
  /** Idioma de esta versión de la página. */
  locale?: Locale;
  /**
   * Si la página existe traducida en los dos idiomas. Si es false (por ejemplo, un
   * artículo del blog sin versión en inglés) no se anuncian alternativas hreflang.
   */
  translated?: boolean;
  /** Usa el título tal cual, sin añadir " | Garcia Travel Fantino". */
  absoluteTitle?: boolean;
  /** Imagen para compartir en redes. Por defecto, la playa de la portada. */
  image?: { url: string; alt?: string };
  /** Versión en Markdown para agentes de IA (ver src/app/md). Solo en español. */
  markdownPath?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

const defaultShareAlt: Record<Locale, string> = {
  es: "Playa tropical, viajes con Garcia Travel Fantino",
  en: "Tropical beach, trips with Garcia Travel Fantino",
};

/**
 * Enlaces hreflang de una página: español, inglés y x-default (el español, que es
 * el idioma principal de la agencia). Google los usa para mostrar a cada persona
 * la versión de su idioma en los resultados.
 */
export const languageAlternates = (spanishPath: string) => ({
  [htmlLang.es]: getSiteUrl(spanishPath),
  [htmlLang.en]: getSiteUrl(localizePath(spanishPath, "en")),
  "x-default": getSiteUrl(spanishPath),
});

/**
 * Metadatos completos de una página: título, descripción, URL canónica, versiones
 * en otros idiomas (hreflang) y vista previa al compartir (Open Graph y X/Twitter).
 *
 * Next.js no combina "openGraph" entre el layout y la página: si una página no define el
 * suyo, hereda el de la portada y al compartirla en WhatsApp o Facebook aparece el título
 * y la URL de la portada. Por eso cada página pública usa esta función.
 */
export const pageMetadata = ({
  title,
  description,
  path,
  locale = "es",
  translated = true,
  absoluteTitle = false,
  image,
  markdownPath,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageMetadataOptions): Metadata => {
  const url = getSiteUrl(localizePath(path, locale));
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  const shareImage = image ?? {
    url: siteConfig.shareImagePath,
    alt: defaultShareAlt[locale],
  };
  const otherLocale: Locale = locale === "es" ? "en" : "es";

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(translated && !noIndex ? { languages: languageAlternates(path) } : {}),
      ...(markdownPath && locale === "es" ? { types: { "text/markdown": markdownPath } } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type,
      locale: ogLocale[locale],
      ...(translated ? { alternateLocale: [ogLocale[otherLocale]] } : {}),
      siteName: siteConfig.name,
      url,
      title: fullTitle,
      description,
      images: [shareImage],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
};
