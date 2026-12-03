import { getSiteUrl, siteConfig } from "@/lib/site";
import { aboutCopy } from "@/lib/about";
import { isExpired, resolveContentImageUrl, type ContentPage } from "@/lib/travel-content";
import { localizePath, schemaLang, type Locale } from "@/i18n/config";

/** Identificadores estables para enlazar las entidades entre páginas. */
export const ORGANIZATION_ID = getSiteUrl("/#travel-agency");
export const WEBSITE_ID = getSiteUrl("/#website");

/**
 * Ficha de la agencia (schema.org TravelAgency). Solo lleva datos reales que ya
 * están en la web: faltan dirección exacta, código postal, horario y coordenadas.
 */
export const getOrganizationJsonLd = (locale: Locale = "es") => ({
  // "Organization" explícito porque algunos analizadores no reconocen TravelAgency como subtipo.
  "@type": ["TravelAgency", "Organization"],
  "@id": ORGANIZATION_ID,
  name: siteConfig.name,
  // Formas en que la gente busca la agencia (con tilde, sin "Fantino").
  alternateName: ["Agencia de Viaje García Travel Fantino", "García Travel Fantino", "Garcia Travel", "García Travel"],
  legalName: siteConfig.legalName,
  description: locale === "en" ? siteConfig.descriptionEn : siteConfig.description,
  disambiguatingDescription: aboutCopy[locale].intro,
  url: getSiteUrl(),
  logo: {
    "@type": "ImageObject",
    url: getSiteUrl(siteConfig.logoPath),
    width: 1024,
    height: 1024,
  },
  image: getSiteUrl(siteConfig.shareImagePath),
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    postalCode: siteConfig.address.postalCode,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    addressCountry: siteConfig.address.country,
  },
  hasMap: siteConfig.mapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: siteConfig.openingHours.days.map((day) => `https://schema.org/${day}`),
      opens: siteConfig.openingHours.opens,
      closes: siteConfig.openingHours.closes,
    },
  ],
  areaServed: [
    { "@type": "Country", name: locale === "en" ? "Dominican Republic" : "República Dominicana" },
    { "@type": "City", name: siteConfig.address.locality },
  ],
  knowsLanguage: "es",
  sameAs: [siteConfig.instagram, siteConfig.facebook, siteConfig.mapsUrl],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactType: "customer service",
      areaServed: "DO",
      availableLanguage: ["es"],
      url: getSiteUrl(localizePath("/contacto", locale)),
    },
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "sales",
      contactOption: "WhatsApp",
      areaServed: "DO",
      availableLanguage: ["es"],
      // Por WhatsApp atienden a cualquier hora.
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(
          (day) => `https://schema.org/${day}`
        ),
        opens: "00:00",
        closes: "23:59",
      },
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: locale === "en" ? "Travel services" : "Servicios de viaje",
    itemListElement: aboutCopy[locale].services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service },
    })),
  },
  publishingPrinciples: getSiteUrl(localizePath("/terminos", locale)),
});

export const getWebSiteJsonLd = (locale: Locale = "es") => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: siteConfig.name,
  url: getSiteUrl(),
  description: locale === "en" ? siteConfig.descriptionEn : siteConfig.description,
  // La web está en español y en inglés (/en).
  inLanguage: [schemaLang.es, schemaLang.en],
  publisher: { "@id": ORGANIZATION_ID },
});

/** JSON-LD común a todas las páginas: la agencia y el sitio web. */
export const getSiteJsonLd = (locale: Locale = "es") => ({
  "@context": "https://schema.org",
  "@graph": [getOrganizationJsonLd(locale), getWebSiteJsonLd(locale)],
});

export type Crumb = { name: string; path: string };

/** Migas de pan. Las rutas se dan en español y se traducen solas. */
export const getBreadcrumbJsonLd = (crumbs: Crumb[], locale: Locale = "es") => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: locale === "en" ? "Home" : "Inicio", path: "/" }, ...crumbs].map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: getSiteUrl(localizePath(crumb.path, locale)),
  })),
});

/** Página simple (nosotros, contacto, legales, blog) con su ruta de migas. */
export const getPageJsonLd = (
  type: "AboutPage" | "ContactPage" | "WebPage" | "CollectionPage",
  name: string,
  path: string,
  description?: string,
  locale: Locale = "es"
) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": type,
      "@id": getSiteUrl(`${localizePath(path, locale)}#webpage`),
      name,
      description,
      url: getSiteUrl(localizePath(path, locale)),
      inLanguage: schemaLang[locale],
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
    },
    getBreadcrumbJsonLd([{ name, path }], locale),
  ],
});

/** Saca el precio numérico y la moneda de textos como "USD 850 p/p en DBL-TPL". */
const parsePrice = (price?: string) => {
  if (!price) return undefined;
  const currency = /US\$|USD|\$/i.test(price) ? "USD" : /RD\$|DOP/i.test(price) ? "DOP" : undefined;
  const amount = price.match(/\d[\d.,]*/)?.[0]?.replace(/,/g, "");
  return currency && amount ? { price: amount, priceCurrency: currency } : undefined;
};

/** Dirección de un destino o paquete (en español por defecto). */
export const getContentPath = (page: ContentPage, locale: Locale = "es") =>
  localizePath(page.type === "package" ? `/paquetes/${page.slug}` : `/destinos/${page.slug}`, locale);

/** Paquete (TouristTrip + Offer) o destino (TouristDestination), con migas y preguntas frecuentes. */
export const getContentJsonLd = (page: ContentPage, locale: Locale = "es") => {
  const path = getContentPath(page);
  const url = getSiteUrl(localizePath(path, locale));
  const image = resolveContentImageUrl(page.heroImage);
  const parsedPrice = parsePrice(page.price);

  const main =
    page.type === "package"
      ? {
          "@type": "TouristTrip",
          "@id": `${url}#trip`,
          name: page.title,
          description: page.description,
          url,
          image,
          inLanguage: schemaLang[locale],
          ...(page.location ? { itinerary: { "@type": "Place", name: page.location } } : {}),
          provider: { "@id": ORGANIZATION_ID },
          offers: {
            "@type": "Offer",
            url,
            ...(parsedPrice ?? {}),
            ...(page.price ? { description: page.price } : {}),
            ...(page.validUntil ? { validThrough: page.validUntil } : {}),
            availability: isExpired(page)
              ? "https://schema.org/SoldOut"
              : "https://schema.org/InStock",
            seller: { "@id": ORGANIZATION_ID },
          },
        }
      : {
          "@type": "TouristDestination",
          "@id": `${url}#destination`,
          name: page.title,
          description: page.description,
          url,
          image,
          inLanguage: schemaLang[locale],
          ...(page.location ? { containedInPlace: { "@type": "Place", name: page.location } } : {}),
          ...(page.highlights.length > 0
            ? {
                includesAttraction: page.highlights.map((highlight) => ({
                  "@type": "TouristAttraction",
                  name: highlight,
                })),
              }
            : {}),
          provider: { "@id": ORGANIZATION_ID },
        };

  return {
    "@context": "https://schema.org",
    "@graph": [
      main,
      getBreadcrumbJsonLd(
        [
          {
            name:
              page.type === "package"
                ? locale === "en" ? "Packages" : "Paquetes"
                : locale === "en" ? "Destinations" : "Destinos",
            path: page.type === "package" ? "/paquetes" : "/destinos",
          },
          { name: page.shortTitle, path },
        ],
        locale
      ),
      ...(page.faq.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              inLanguage: schemaLang[locale],
              mainEntity: page.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ]
        : []),
    ],
  };
};

/** Portada: la página y la lista de destinos y promociones que muestra. */
export const getHomeJsonLd = (pages: ContentPage[], locale: Locale = "es") => {
  const home = localizePath("/", locale);
  const listId = getSiteUrl(`${home}#destinos-y-promociones`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": getSiteUrl(`${home}#webpage`),
        name: siteConfig.name,
        description: locale === "en" ? siteConfig.descriptionEn : siteConfig.description,
        url: getSiteUrl(home),
        inLanguage: schemaLang[locale],
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORGANIZATION_ID },
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: locale === "en" ? "Destinations and travel deals" : "Destinos y promociones",
        itemListElement: pages.map((page, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: page.title,
          url: getSiteUrl(getContentPath(page, locale)),
        })),
      },
    ],
  };
};

/** Página de listado (/destinos o /paquetes): la colección, sus elementos y las migas. */
export const getListJsonLd = (
  name: string,
  path: string,
  description: string,
  pages: ContentPage[],
  locale: Locale = "es"
) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": getSiteUrl(`${localizePath(path, locale)}#webpage`),
      name,
      description,
      url: getSiteUrl(localizePath(path, locale)),
      inLanguage: schemaLang[locale],
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: pages.map((page, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: page.title,
          url: getSiteUrl(getContentPath(page, locale)),
        })),
      },
    },
    getBreadcrumbJsonLd([{ name, path }], locale),
  ],
});
