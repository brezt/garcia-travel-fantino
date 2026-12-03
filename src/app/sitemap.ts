import type { MetadataRoute } from "next";
import { getSiteUrl, SITE_UPDATED_AT } from "@/lib/site";
import { LEGAL_UPDATED_AT } from "@/lib/legal";
import { getContentPath } from "@/lib/structured-data";
import { isExpired } from "@/lib/travel-content";
import { getDestinations, getPackages, getPosts } from "@/lib/cms";
import { languageAlternates } from "@/lib/seo";
import { localizePath, type Locale } from "@/i18n/config";

export const revalidate = 60;

/** La más reciente de varias fechas (texto ISO o AAAA-MM-DD). */
const latest = (...dates: (string | undefined)[]) =>
  new Date(
    Math.max(...dates.filter((date): date is string => Boolean(date)).map((date) => new Date(date).getTime()))
  );

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [destinations, packages, posts, englishDestinations, englishPackages] = await Promise.all([
    getDestinations(),
    getPackages(),
    getPosts(),
    getDestinations("en"),
    getPackages("en"),
  ]);
  const englishPosts = posts.filter((post) => post.hasEnglish);

  const contentPages = [...destinations, ...packages].filter((page) => !isExpired(page));
  const postDates = posts.map((post) => post.updatedAt ?? post.publishedAt);
  // La portada muestra destinos, promociones y artículos: cambia cuando cambia cualquiera de ellos.
  const homeUpdatedAt = latest(SITE_UPDATED_AT, ...contentPages.map((page) => page.updatedAt), ...postDates);

  type Entry = MetadataRoute.Sitemap[number];

  /**
   * Una entrada por idioma. Si la página existe traducida, cada versión enlaza a la
   * otra (hreflang) para que Google muestre la de cada idioma.
   */
  const both = (
    spanishPath: string,
    entry: Omit<Entry, "url" | "alternates">,
    translated = true
  ): Entry[] => {
    const locales: Locale[] = translated ? ["es", "en"] : ["es"];
    return locales.map((locale) => ({
      ...entry,
      url: getSiteUrl(localizePath(spanishPath, locale)),
      ...(translated ? { alternates: { languages: languageAlternates(spanishPath) } } : {}),
    }));
  };

  const isTranslated = (page: { slug: string; type: string }) =>
    [...englishDestinations, ...englishPackages].some(
      (english) => english.slug === page.slug && english.type === page.type && english.translated !== false
    );

  return [
    ...both("/", { lastModified: homeUpdatedAt, changeFrequency: "weekly", priority: 1 }),
    ...["/destinos", "/paquetes"].flatMap((path) =>
      both(path, { lastModified: homeUpdatedAt, changeFrequency: "weekly", priority: 0.8 })
    ),
    ...["/nosotros", "/contacto"].flatMap((path) =>
      both(path, { lastModified: latest(SITE_UPDATED_AT), changeFrequency: "monthly", priority: 0.5 })
    ),
    ...["/privacidad", "/terminos"].flatMap((path) =>
      both(path, { lastModified: latest(LEGAL_UPDATED_AT), changeFrequency: "yearly", priority: 0.3 })
    ),
    ...contentPages.flatMap((page) =>
      both(
        getContentPath(page),
        {
          lastModified: latest(page.updatedAt ?? SITE_UPDATED_AT),
          changeFrequency: "monthly",
          priority: page.type === "package" ? 0.9 : 0.85,
        },
        isTranslated(page)
      )
    ),
    ...(posts.length > 0
      ? both(
          "/blog",
          { lastModified: latest(...postDates), changeFrequency: "weekly", priority: 0.7 },
          // El blog en inglés solo se anuncia cuando tiene artículos traducidos.
          englishPosts.length > 0
        )
      : []),
    ...posts.flatMap((post) =>
      both(
        `/blog/${post.slug}`,
        {
          lastModified: latest(post.updatedAt ?? post.publishedAt),
          changeFrequency: "monthly",
          priority: 0.6,
        },
        post.hasEnglish
      )
    ),
  ];
}
