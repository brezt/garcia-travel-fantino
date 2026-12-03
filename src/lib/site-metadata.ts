import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";
import { languageAlternates } from "@/lib/seo";
import { localizePath, ogLocale, type Locale } from "@/i18n/config";

const copy = {
  es: {
    title: "Garcia Travel Fantino | Agencia de viajes en Fantino, RD",
    description: siteConfig.description,
    keywords: [
      "agencia de viajes en Fantino",
      "Garcia Travel Fantino",
      "agencia de viajes República Dominicana",
      "paquetes turísticos República Dominicana",
      "vuelos desde Fantino",
      "hoteles todo incluido",
      "viajes a Punta Cana",
      "viajes a Bayahibe",
      "viajes a Samaná",
      "cruceros República Dominicana",
      "paquetes a Punta Cana desde República Dominicana",
      "paquetes turísticos en Fantino",
    ],
    shareAlt: "Playa tropical, viajes con Garcia Travel Fantino",
    logoAlt: "Logo de Garcia Travel Fantino",
  },
  en: {
    title: "Garcia Travel Fantino | Travel Agency in the Dominican Republic",
    description: siteConfig.descriptionEn,
    keywords: [
      "travel agency Dominican Republic",
      "Dominican Republic travel agency",
      "Garcia Travel Fantino",
      "travel agency in Fantino",
      "Punta Cana vacation packages",
      "Punta Cana all-inclusive resorts",
      "Samaná trips",
      "Samaná whale watching",
      "Bayahibe vacation",
      "Saona Island excursion",
      "Dominican Republic vacation packages",
      "flights to the Dominican Republic",
      "cruises from the Dominican Republic",
    ],
    shareAlt: "Tropical beach, trips with Garcia Travel Fantino",
    logoAlt: "Garcia Travel Fantino logo",
  },
};

/** Metadatos comunes de la web (layout raíz de cada idioma). */
export const siteMetadata = (locale: Locale): Metadata => {
  const t = copy[locale];
  const home = localizePath("/", locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: t.description,
    keywords: t.keywords,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
      canonical: home,
      languages: languageAlternates("/"),
      ...(locale === "es" ? { types: { "text/markdown": "/index.md" } } : {}),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[locale === "es" ? "en" : "es"]],
      url: getSiteUrl(home),
      siteName: siteConfig.name,
      title: t.title,
      description: t.description,
      images: [
        { url: siteConfig.shareImagePath, width: 1024, height: 571, alt: t.shareAlt },
        { url: siteConfig.logoPath, width: 1024, height: 1024, alt: t.logoAlt },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.title,
      description: t.description,
      images: [siteConfig.shareImagePath],
    },
    category: "travel",
    icons: {
      icon: "/favicon.ico",
      apple: siteConfig.logoPath,
    },
  };
};
