import type { PortableTextBlock } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import { imageUrl, sanityClient, SANITY_CACHE_TAG } from "@/sanity/client";
import { siteConfig } from "@/lib/site";
import {
  destinations as localDestinations,
  isExpired,
  localizeContentPage,
  packages as localPackages,
  type ContentPage,
  type ContentTranslation,
} from "@/lib/travel-content";
import type { Locale } from "@/i18n/config";

/**
 * Capa de datos del sitio. Lee del panel (Sanity) y, si el panel todavía no
 * tiene contenido de un tipo o no responde, usa el contenido que ya estaba en
 * el código. Así la web nunca se queda vacía.
 */

/** Segundos que una página se guarda antes de volver a preguntar al panel. */
export const CMS_REVALIDATE_SECONDS = 60;

const cmsFetch = async <T>(query: string, params: Record<string, string> = {}) => {
  try {
    return await sanityClient.fetch<T>(query, params, {
      next: { tags: [SANITY_CACHE_TAG], revalidate: CMS_REVALIDATE_SECONDS },
    });
  } catch (error) {
    console.error(
      "[cms] No se pudo leer el panel, uso el contenido de respaldo:",
      error instanceof Error ? error.message : error
    );
    return null;
  }
};

type SanityImage = SanityImageSource & { alt?: string };

type SanityContentPage = {
  _type: "destino" | "paquete";
  _updatedAt?: string;
  slug: string;
  title: string;
  shortTitle?: string;
  eyebrow?: string;
  location?: string;
  description?: string;
  heroImage?: SanityImage;
  promoImage?: SanityImage;
  highlights?: string[];
  sections?: ContentPage["sections"];
  faq?: ContentPage["faq"];
  whatsappMessage?: string;
  featured?: boolean;
  validUntil?: string;
  duration?: string;
  price?: string;
  documents?: { title?: string; url?: string }[];
  en?: ContentTranslation;
};

const contentProjection = `{
  _type,
  _updatedAt,
  "slug": slug.current,
  title,
  shortTitle,
  eyebrow,
  location,
  description,
  heroImage,
  promoImage,
  highlights,
  sections[]{title, body},
  faq[]{question, answer},
  whatsappMessage,
  featured,
  validUntil,
  duration,
  price,
  "documents": documents[]{title, "url": asset->url},
  en{title, shortTitle, eyebrow, location, description, imageAlt, highlights, sections[]{title, body}, faq[]{question, answer}, whatsappMessage, duration, price}
}`;

const toContentPage = (doc: SanityContentPage): ContentPage => {
  const type = doc._type === "paquete" ? "package" : "destination";
  const heroImage = doc.heroImage ? imageUrl(doc.heroImage) : siteConfig.shareImagePath;

  return {
    slug: doc.slug,
    type,
    title: doc.title,
    shortTitle: doc.shortTitle || doc.title,
    metaTitle: `${doc.title} | ${siteConfig.name}`,
    description: doc.description || "",
    heroImage,
    imageAlt: doc.heroImage?.alt || doc.title,
    eyebrow: doc.eyebrow || (type === "package" ? "Promoción" : "Destino"),
    location: doc.location || "",
    duration: doc.duration || undefined,
    price: doc.price || undefined,
    validUntil: doc.validUntil || undefined,
    featured: Boolean(doc.featured),
    promoImage: doc.promoImage ? imageUrl(doc.promoImage, 2000) : undefined,
    documents: (doc.documents ?? []).filter(
      (document): document is { title: string; url: string } => Boolean(document.title && document.url)
    ),
    highlights: doc.highlights ?? [],
    sections: doc.sections ?? [],
    faq: doc.faq ?? [],
    updatedAt: doc._updatedAt,
    en: doc.en ?? undefined,
    whatsappMessage:
      doc.whatsappMessage ||
      `Hola Garcia Travel, me interesa "${doc.title}". ¿Me pueden dar más información?`,
  };
};

const withFallback = <T>(items: T[] | null, fallback: T[]) =>
  items && items.length > 0 ? items : fallback;

export const getDestinations = async (locale: Locale = "es") => {
  const docs = await cmsFetch<SanityContentPage[]>(
    `*[_type == "destino" && defined(slug.current)] | order(title asc) ${contentProjection}`
  );
  return withFallback(docs?.map(toContentPage) ?? null, localDestinations).map((page) =>
    localizeContentPage(page, locale)
  );
};

export const getPackages = async (locale: Locale = "es") => {
  const docs = await cmsFetch<SanityContentPage[]>(
    `*[_type == "paquete" && defined(slug.current)] | order(coalesce(validUntil, "9999-12-31") asc) ${contentProjection}`
  );
  return withFallback(docs?.map(toContentPage) ?? null, localPackages).map((page) =>
    localizeContentPage(page, locale)
  );
};

export const getDestinationBySlug = async (slug: string, locale: Locale = "es") =>
  (await getDestinations(locale)).find((destination) => destination.slug === slug);

export const getPackageBySlug = async (slug: string, locale: Locale = "es") =>
  (await getPackages(locale)).find((travelPackage) => travelPackage.slug === slug);

export const getActivePackages = async (locale: Locale = "es") =>
  (await getPackages(locale)).filter((travelPackage) => !isExpired(travelPackage));

export type Testimonial = {
  name: string;
  role: string;
  content: string;
  highlight: boolean;
  /** Estrellas (1 a 5). Si falta, se muestran 5. */
  rating?: number;
  /** Traducción al inglés de la opinión (y del viaje). */
  en?: { role?: string; content?: string };
};

// Reseñas reales del Perfil de Empresa de Google (copiadas el 19/11/2026).
// En inglés se muestran traducidas y se indica que el original está en español.
const translatedReview = "Google review (translated from Spanish)";
const localTestimonials: Testimonial[] = [
  { name: "Junior Francisco Peña Rosario", role: "Reseña en Google", content: "Es la mejor agencia que he tenido el placer de usar sus servicios.", highlight: false, en: { role: translatedReview, content: "It's the best agency whose services I've had the pleasure of using." } },
  { name: "Eridania", role: "Reseña en Google", content: "La mejor agencia García Travel Fantino: seriedad, dedicación y seguimiento. No hay duda, recomendada al 100 💯💪", highlight: true, en: { role: translatedReview, content: "García Travel Fantino is the best agency: professional, dedicated and they follow up. No doubt about it, 100% recommended 💯💪" } },
  { name: "Marianely Reyes", role: "Reseña en Google", content: "La agencia de viajes Garcia Travel, la recomiendo, ofrece muy buenos servicios y la atención es muy agradable.", highlight: false, en: { role: translatedReview, content: "I recommend Garcia Travel. They offer very good services and the customer care is very friendly." } },
  { name: "Ana Portorreal", role: "Reseña en Google", content: "Excelente la experiencia con ellos, al 100 recomendado.", highlight: false, en: { role: translatedReview, content: "An excellent experience with them, 100% recommended." } },
  { name: "Enmanuel Mata Castillo", role: "Reseña en Google", content: "Excelentes servicios, se las recomiendo por experiencia.", highlight: false, rating: 4, en: { role: translatedReview, content: "Excellent service, I recommend them from my own experience." } },
];

export const getTestimonials = async (locale: Locale = "es") => {
  const docs = await cmsFetch<Testimonial[]>(
    `*[_type == "testimonio"] | order(coalesce(order, 999) asc, _createdAt desc)[0...6]{
      name,
      "role": coalesce(trip, ""),
      content,
      "highlight": coalesce(highlight, false),
      "en": {"role": en.trip, "content": en.content}
    }`
  );
  const testimonials = withFallback(docs, localTestimonials);
  if (locale === "es") return testimonials;
  // Sin traducción, la opinión se muestra en su idioma original.
  return testimonials.map((testimonial) => ({
    ...testimonial,
    role: testimonial.en?.role || testimonial.role,
    content: testimonial.en?.content || testimonial.content,
  }));
};

export type PostSummary = {
  slug: string;
  title: string;
  publishedAt: string;
  updatedAt?: string;
  excerpt: string;
  coverImage?: string;
  coverAlt: string;
  /** Si el artículo tiene versión en inglés (título y resumen). */
  hasEnglish: boolean;
};

export type Post = PostSummary & {
  body: PortableTextBlock[];
};

type SanityPost = Omit<PostSummary, "coverImage" | "coverAlt" | "updatedAt" | "hasEnglish"> & {
  _updatedAt?: string;
  coverImage?: SanityImage;
  body?: PortableTextBlock[];
  en?: { title?: string; excerpt?: string; coverAlt?: string; body?: PortableTextBlock[] } | null;
};

const toPostSummary = ({ coverImage, ...post }: SanityPost, locale: Locale = "es"): PostSummary => {
  const hasEnglish = Boolean(post.en?.title && post.en?.excerpt);
  const english = locale === "en" && hasEnglish ? post.en : null;
  const title = english?.title || post.title;
  return {
    slug: post.slug,
    title,
    publishedAt: post.publishedAt,
    updatedAt: post._updatedAt,
    excerpt: english?.excerpt || post.excerpt || "",
    coverImage: coverImage ? imageUrl(coverImage, 1600) : undefined,
    coverAlt: english?.coverAlt || coverImage?.alt || title,
    hasEnglish,
  };
};

const postFilter = `_type == "post" && defined(slug.current) && publishedAt <= now()`;
/** En inglés solo salen los artículos que tienen traducción. */
const localeFilter = (locale: Locale) => (locale === "en" ? " && defined(en.title) && defined(en.excerpt)" : "");

export const getPosts = async (limit = 50, locale: Locale = "es") =>
  (
    (await cmsFetch<SanityPost[]>(
      `*[${postFilter}${localeFilter(locale)}] | order(publishedAt desc)[0...$limit]{
        "slug": slug.current, _updatedAt, title, publishedAt, excerpt, coverImage, en{title, excerpt}
      }`.replace("$limit", String(limit))
    )) ?? []
  ).map((post) => toPostSummary(post, locale));

export const getPostBySlug = async (slug: string, locale: Locale = "es"): Promise<Post | undefined> => {
  const post = await cmsFetch<SanityPost | null>(
    `*[${postFilter}${localeFilter(locale)} && slug.current == $slug][0]{
      "slug": slug.current, _updatedAt, title, publishedAt, excerpt, coverImage, body, en{title, excerpt, coverAlt, body}
    }`,
    { slug }
  );
  if (!post) return undefined;
  const body = locale === "en" && post.en?.body?.length ? post.en.body : post.body;
  return { ...toPostSummary(post, locale), body: body ?? [] };
};
