import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/site";
import { getPageJsonLd } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { commonCopy } from "@/i18n/common";
import { localizePath, type Locale } from "@/i18n/config";

const es = {
  title: "Contacto",
  description: `Cotiza tu viaje con ${siteConfig.name}: WhatsApp y teléfono ${siteConfig.phone}, correo ${siteConfig.email}, en ${siteConfig.address.locality}, República Dominicana.`,
  intro: "Cuéntanos a dónde quieres ir y te preparamos una cotización personalizada. La forma más rápida es WhatsApp.",
  phone: "Teléfono",
  email: "Correo",
  location: "Ubicación",
  hours: "Horario",
};

const copy: Record<Locale, typeof es> = {
  es,
  en: {
    title: "Contact us",
    description: `Get a quote for your trip with ${siteConfig.name}: WhatsApp and phone ${siteConfig.phone}, email ${siteConfig.email}. Travel agency in ${siteConfig.address.locality}, Dominican Republic.`,
    intro: "Tell us where you want to go and we'll prepare a personalized quote. WhatsApp is the fastest way to reach us.",
    phone: "Phone",
    email: "Email",
    location: "Location",
    hours: "Opening hours",
  },
};

export const contactMetadata = (locale: Locale): Metadata =>
  pageMetadata({
    title: copy[locale].title,
    description: copy[locale].description,
    path: "/contacto",
    locale,
    markdownPath: "/contacto.md",
  });

export default function ContactView({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const common = commonCopy[locale];
  const { address } = siteConfig;
  const channels = [
    { Icon: MessageCircle, label: "WhatsApp", value: siteConfig.phone, href: getWhatsAppUrl(common.quoteMessage) },
    { Icon: Phone, label: t.phone, value: siteConfig.phone, href: `tel:${siteConfig.phoneHref}` },
    { Icon: Mail, label: t.email, value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    {
      Icon: MapPin,
      label: t.location,
      value: `${address.street}, ${address.postalCode} ${address.locality}, ${address.region}, ${common.country}`,
      href: siteConfig.mapsUrl,
    },
  ];
  const hours = [common.officeHours, common.onlineHours];

  return (
    <main className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd("ContactPage", t.title, "/contacto", t.description, locale)),
        }}
      />
      <Header locale={locale} />
      <section className="bg-brand-navy px-6 pb-16 pt-44 md:pt-48">
        <div className="mx-auto max-w-5xl">
          <Link
            href={localizePath("/", locale)}
            className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white"
          >
            <ArrowLeft size={16} />
            {common.backHome}
          </Link>
          <h1 className="font-montserrat text-3xl font-extrabold text-white md:text-[2.75rem] tracking-tight">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">
            {t.intro}
          </p>
          <address className="mt-10 grid grid-cols-1 gap-4 not-italic sm:grid-cols-2">
            {channels.map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 text-white transition-colors hover:bg-white/20"
              >
                <Icon size={22} className="shrink-0 text-brand-gold" />
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60">{label}</span>
                  <span className="text-sm font-medium">{value}</span>
                </span>
              </a>
            ))}
          </address>
          <div className="mt-4 flex items-start gap-4 rounded-2xl bg-white/10 p-5 text-white">
            <Clock size={22} className="mt-0.5 shrink-0 text-brand-gold" />
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-white/60">{t.hours}</span>
              {hours.map((line) => (
                <span key={line} className="block text-sm font-medium">{line}</span>
              ))}
            </span>
          </div>
        </div>
      </section>
      <ContactForm locale={locale} />
      <Footer locale={locale} />
    </main>
  );
}
