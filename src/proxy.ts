import { NextResponse, type NextRequest } from "next/server";
import { hasEnglishVersion, localizePath, LOCALE_COOKIE } from "@/i18n/config";

/**
 * Idioma automático: quien entra a una página en español con el navegador en inglés
 * (y no ha elegido idioma con el selector) va a la misma página en /en.
 *
 * - Nunca se redirige a buscadores ni a vistas previas de redes sociales: Google tiene
 *   que poder ver las dos versiones (cada una enlaza a la otra con hreflang).
 * - Si la persona elige un idioma con el selector, se guarda en la cookie "idioma" y
 *   se respeta siempre.
 * - Las páginas en inglés nunca redirigen al español.
 */

const BOT_PATTERN =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|meta-externalagent|whatsapp|telegram|slack|discord|twitter|linkedin|embedly|pinterest|preview|lighthouse|pagespeed|headless|chrome-lighthouse|gtmetrix|curl|wget|python|node-fetch|axios|go-http|java\//i;

/** Peso (q) del español y del inglés en la cabecera Accept-Language del navegador. */
const languageWeights = (header: string) => {
  const weights = { es: 0, en: 0 };
  header.split(",").forEach((part, index) => {
    const [tag, ...params] = part.trim().toLowerCase().split(";");
    const primary = tag.split("-")[0];
    if (primary !== "es" && primary !== "en") return;
    const qParam = params.find((param) => param.trim().startsWith("q="));
    const q = qParam ? Number.parseFloat(qParam.split("=")[1]) : 1;
    // Con el mismo q gana el que aparece antes.
    const weight = (Number.isFinite(q) ? q : 0) - index * 0.0001;
    if (weight > weights[primary]) weights[primary] = weight;
  });
  return weights;
};

export const prefersEnglish = (acceptLanguage: string | null) => {
  if (!acceptLanguage) return false;
  const { es, en } = languageWeights(acceptLanguage);
  return en > 0 && en > es;
};

export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (!hasEnglishVersion(pathname)) return NextResponse.next();

  const accept = request.headers.get("accept") ?? "";
  // Agentes de IA que piden Markdown y peticiones internas de Next (prefetch, RSC).
  if (accept.includes("text/markdown") || request.headers.has("rsc") || request.headers.has("next-router-prefetch")) {
    return NextResponse.next();
  }

  const userAgent = request.headers.get("user-agent") ?? "";
  if (!userAgent || BOT_PATTERN.test(userAgent)) return NextResponse.next();

  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  const wantsEnglish = chosen ? chosen === "en" : prefersEnglish(request.headers.get("accept-language"));
  if (!wantsEnglish) return NextResponse.next();

  // Dirección relativa: detrás del servidor de Hostinger el host interno no es el dominio público.
  return new NextResponse(null, {
    status: 307,
    headers: {
      Location: `${localizePath(pathname, "en")}${request.nextUrl.search}`,
      // La respuesta depende del idioma del navegador y de la cookie: que ninguna caché la comparta.
      "Cache-Control": "private, no-store",
      Vary: "Accept-Language, Cookie",
    },
  });
}

export const config = {
  // Solo las páginas públicas en español que tienen versión en inglés.
  // Los artículos del blog no: no todos están traducidos.
  matcher: [
    "/",
    "/destinos",
    "/destinos/:slug",
    "/paquetes",
    "/paquetes/:slug",
    "/nosotros",
    "/contacto",
    "/privacidad",
    "/terminos",
    "/blog",
  ],
};
