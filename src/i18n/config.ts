/**
 * Idiomas de la web. El español vive en la raíz (/destinos, /nosotros…) y el
 * inglés bajo /en con direcciones en inglés (/en/destinations, /en/about…).
 */
export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

/** Cookie que guarda el idioma elegido con el selector (ES / EN). */
export const LOCALE_COOKIE = "idioma";

/** Código para hreflang, <html lang> e inLanguage. */
export const htmlLang: Record<Locale, string> = { es: "es", en: "en" };
/** Código para Open Graph (Facebook, WhatsApp). */
export const ogLocale: Record<Locale, string> = { es: "es_DO", en: "en_US" };
/** Código para schema.org (inLanguage). */
export const schemaLang: Record<Locale, string> = { es: "es-DO", en: "en" };

/**
 * Primer tramo de cada dirección en español y su equivalente en inglés.
 * Si se añade una página nueva con versión en inglés, se añade aquí.
 */
const segmentMap: [es: string, en: string][] = [
  ["destinos", "destinations"],
  ["paquetes", "packages"],
  ["nosotros", "about"],
  ["contacto", "contact"],
  ["privacidad", "privacy"],
  ["terminos", "terms"],
  ["blog", "blog"],
];

const esToEn = new Map(segmentMap);
const enToEs = new Map(segmentMap.map(([es, en]) => [en, es]));

const splitHash = (path: string) => {
  const index = path.indexOf("#");
  return index === -1 ? [path, ""] : [path.slice(0, index), path.slice(index)];
};

/** true si la dirección pertenece a la versión en inglés. */
export const isEnglishPath = (path: string) => path === "/en" || path.startsWith("/en/") || path.startsWith("/en#");

/**
 * Convierte una dirección en español ("/destinos/samana", "/#contacto") a la del
 * idioma pedido ("/en/destinations/samana", "/en#contacto").
 */
export const localizePath = (spanishPath: string, locale: Locale): string => {
  if (locale === "es") return spanishPath;
  const [path, hash] = splitHash(spanishPath);
  const [, first = "", ...rest] = path.split("/");
  if (!first) return `/en${hash}`;
  const translated = esToEn.get(first);
  if (!translated) return spanishPath;
  return `/en/${[translated, ...rest].join("/")}${hash}`;
};

/** Dirección en español de cualquier dirección (en inglés o en español). */
export const toSpanishPath = (anyPath: string): string => {
  if (!isEnglishPath(anyPath)) return anyPath;
  const [path, hash] = splitHash(anyPath);
  const [, , first = "", ...rest] = path.split("/");
  if (!first) return `/${hash}`;
  const translated = enToEs.get(first) ?? first;
  return `/${[translated, ...rest].join("/")}${hash}`;
};

/** true si la dirección en español tiene página equivalente en inglés. */
export const hasEnglishVersion = (spanishPath: string) => {
  const [path] = splitHash(spanishPath);
  const first = path.split("/")[1] ?? "";
  return !first || esToEn.has(first);
};

/** Idioma de una dirección. */
export const localeFromPath = (path: string): Locale => (isEnglishPath(path) ? "en" : "es");
