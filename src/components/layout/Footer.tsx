"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { commonCopy } from "@/i18n/common";
import { localizePath, type Locale } from "@/i18n/config";

const mapsUrl = siteConfig.mapsUrl;
const mapsEmbedUrl =
  "https://www.google.com/maps?q=Garcia%20Travel%20Fantino%2C%20Fantino%2C%20Rep%C3%BAblica%20Dominicana&output=embed";

const InstagramIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const es = {
  tagline: "Ofrecemos experiencias de viaje únicas alrededor del mundo con el mejor servicio.",
  of: "de",
  services: "Servicios",
  flights: "Vuelos",
  hotels: "Hoteles",
  packages: "Paquetes",
  destinations: "Destinos",
  agency: "Agencia",
  about: "Sobre nosotros",
  contact: "Contacto",
  terms: "Términos y condiciones",
  privacy: "Política de privacidad",
  location: "Ubicación",
  mapsAria: "Abrir ubicación de Garcia Travel Fantino en Google Maps",
  mapTitle: "Mapa de Garcia Travel Fantino",
  viewMap: "Ver ubicación en Google Maps",
  rights: "(c) 2026 GARCIA TRAVEL FANTINO. TODOS LOS DERECHOS RESERVADOS.",
};

const copy: Record<Locale, typeof es> = {
  es,
  en: {
    tagline: "Unique travel experiences around the world, with the best service.",
    of: "on",
    services: "Services",
    flights: "Flights",
    hotels: "Hotels",
    packages: "Packages",
    destinations: "Destinations",
    agency: "Agency",
    about: "About us",
    contact: "Contact",
    terms: "Terms and conditions",
    privacy: "Privacy policy",
    location: "Location",
    mapsAria: "Open Garcia Travel Fantino's location in Google Maps",
    mapTitle: "Map of Garcia Travel Fantino",
    viewMap: "View location on Google Maps",
    rights: "(c) 2026 GARCIA TRAVEL FANTINO. ALL RIGHTS RESERVED.",
  },
};

const Footer = ({ locale = "es" }: { locale?: Locale }) => {
  const t = copy[locale];
  const common = commonCopy[locale];
  const path = (spanishPath: string) => localizePath(spanishPath, locale);
  // En español se usan /about y /terms (alias de /nosotros y /terminos) a propósito: ver next.config.ts.
  const aboutHref = locale === "es" ? "/about" : path("/nosotros");
  const termsHref = locale === "es" ? "/terms" : path("/terminos");
  const socialLinks = [
    { href: siteConfig.instagram, label: `Instagram ${t.of} Garcia Travel Fantino`, Icon: InstagramIcon },
    { href: siteConfig.facebook, label: `Facebook ${t.of} Garcia Travel Fantino`, Icon: FacebookIcon },
  ];

  return (
    <footer className="bg-[#2A2C32] text-white pt-20 pb-28 md:pb-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-24 mb-16">
        <div className="flex-1 max-w-sm">
          <Link href={path("/")} className="inline-flex items-center mb-6 -ml-3">
            <Image
              src="/images/logo-garcia-travel-fantino-blanco-360.webp"
              alt="Garcia Travel Fantino"
              width={512}
              height={512}
              className="w-[170px] md:w-[210px] h-auto object-contain"
            />
          </Link>
          <p className="text-white/50 text-xs leading-relaxed mb-8">
            {t.tagline}
          </p>
          <div className="flex gap-4">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-8 h-8 bg-white/10 hover:bg-brand-teal transition-colors duration-300 rounded-full flex items-center justify-center"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex-1 flex gap-12 lg:gap-24">
          <div>
            <p className="text-brand-teal text-[10px] font-bold tracking-[0.2em] uppercase mb-6">{t.services}</p>
            <ul className="space-y-4 text-xs text-white/70">
              <li><Link href={path("/#contacto")} className="hover:text-white transition-colors">{t.flights}</Link></li>
              <li><Link href={path("/#contacto")} className="hover:text-white transition-colors">{t.hotels}</Link></li>
              <li><Link href={path("/paquetes")} className="hover:text-white transition-colors">{t.packages}</Link></li>
              <li><Link href={path("/destinos")} className="hover:text-white transition-colors">{t.destinations}</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-brand-teal text-[10px] font-bold tracking-[0.2em] uppercase mb-6">{t.agency}</p>
            <ul className="space-y-4 text-xs text-white/70">
              <li><Link href={aboutHref} className="hover:text-white transition-colors">{t.about}</Link></li>
              <li><Link href={path("/contacto")} className="hover:text-white transition-colors">{t.contact}</Link></li>
              <li><Link href={termsHref} className="hover:text-white transition-colors">{t.terms}</Link></li>
              <li><Link href={path("/privacidad")} className="hover:text-white transition-colors">{t.privacy}</Link></li>
              <li><a href={siteConfig.reviewUrl} className="hover:text-white transition-colors">{common.leaveReview}</a></li>
              <li><LanguageSwitcher locale={locale} className="hover:text-white transition-colors" /></li>
            </ul>
          </div>
        </div>

        <div className="flex-1 flex justify-start md:justify-end">
          <div className="text-left md:text-right w-full max-w-[220px]">
            <p className="text-brand-teal text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-left">{t.location}</p>
            <a
              href={mapsUrl}
              className="group block text-left"
              aria-label={t.mapsAria}
            >
              <div className="relative w-full h-32 overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-lg shadow-black/20">
                <iframe
                  src={mapsEmbedUrl}
                  title={t.mapTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale transition-all duration-500 group-hover:grayscale-0"
                />
              </div>
              <span className="mt-3 block text-xs text-white/70 group-hover:text-white transition-colors">
                {t.viewMap}
              </span>
            </a>
            <address className="mt-3 text-left text-xs not-italic leading-relaxed text-white/50">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.postalCode} {siteConfig.address.locality}, {siteConfig.address.region}
              <br />
              {common.country}
            </address>
            <p className="mt-3 text-left text-xs leading-relaxed text-white/50">
              {common.officeHours}
              <br />
              {common.onlineHours}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-center items-center text-[10px] text-white/40 uppercase tracking-wider">
        <p>{t.rights}</p>
      </div>
    </footer>
  );
};

export default Footer;
