import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Bus,
  Clock,
  Compass,
  Hotel,
  Luggage,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  PlaneTakeoff,
  SearchCheck,
  ShieldCheck,
  Ship,
  Star,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MissionVisionValues from "@/components/sections/MissionVisionValues";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { aboutCopy } from "@/lib/about";
import { siteConfig } from "@/lib/site";
import { getPageJsonLd } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/seo";
import { commonCopy } from "@/i18n/common";
import { localizePath, type Locale } from "@/i18n/config";

const { address } = siteConfig;

const es = {
  title: "Sobre nosotros",
  description: `Conoce a ${siteConfig.name}, agencia de viajes en ${address.locality}, República Dominicana: misión, visión, valores y servicios.`,
  local: `Somos una agencia de viajes de ${address.locality}, en ${address.region}. Atendemos en persona en nuestra oficina y por WhatsApp a cualquier hora, para que planear tu viaje sea tan fácil como enviar un mensaje.`,
  servicesEyebrow: "Nuestros servicios",
  servicesTitle: "Todo tu viaje en un solo lugar",
  servicesText: "Desde un fin de semana en la playa hasta un viaje por el mundo: nos ocupamos de cada parte.",
  howEyebrow: "Cómo trabajamos",
  howTitle: "Tu viaje en tres pasos",
  steps: [
    {
      title: "Nos cuentas tu idea",
      text: "Por WhatsApp, por el formulario o en la oficina: a dónde quieres ir, cuándo y con quién.",
    },
    {
      title: "Te enviamos opciones",
      text: "Comparamos vuelos, hoteles y paquetes y te mandamos propuestas claras, con precios, para que elijas.",
    },
    {
      title: "Reservamos y te acompañamos",
      text: "Nos encargamos de las reservas y seguimos a tu lado antes y durante el viaje.",
    },
  ],
  visitEyebrow: "Visítanos",
  visitTitle: "Te esperamos en Fantino",
  visitText: "Pasa por la oficina para planear tu viaje con calma, o escríbenos y te respondemos enseguida.",
  visitMessage: "Hola Garcia Travel, me gustaría planear un viaje con ustedes.",
  writeUs: "Escríbenos",
  addressLabel: "Dirección",
  viewMap: "Ver en Google Maps",
  hoursLabel: "Horario",
  phoneLabel: "Teléfono y WhatsApp",
};

const copy: Record<Locale, typeof es> = {
  es,
  en: {
    title: "About us",
    description: `Meet ${siteConfig.name}, a travel agency in ${address.locality}, Dominican Republic: our mission, vision, values and services.`,
    local: `We are a travel agency based in ${address.locality}, in the ${address.region} province of the Dominican Republic. We see clients in person at our office and answer on WhatsApp at any time, so planning your trip is as easy as sending a message.`,
    servicesEyebrow: "Our services",
    servicesTitle: "Your whole trip in one place",
    servicesText: "From a weekend at the beach to a trip around the world: we take care of every part.",
    howEyebrow: "How we work",
    howTitle: "Your trip in three steps",
    steps: [
      {
        title: "Tell us your idea",
        text: "On WhatsApp, through the form or at our office: where you want to go, when and with whom.",
      },
      {
        title: "We send you options",
        text: "We compare flights, hotels and packages and send you clear proposals with prices so you can choose.",
      },
      {
        title: "We book and stay with you",
        text: "We handle the bookings and stay by your side before and during your trip.",
      },
    ],
    visitEyebrow: "Visit us",
    visitTitle: "Come see us in Fantino",
    visitText: "Stop by the office to plan your trip calmly, or message us and we'll get back to you right away.",
    visitMessage: "Hi Garcia Travel, I'd like to plan a trip with you.",
    writeUs: "Message us",
    addressLabel: "Address",
    viewMap: "View on Google Maps",
    hoursLabel: "Opening hours",
    phoneLabel: "Phone and WhatsApp",
  },
};

export const aboutMetadata = (locale: Locale): Metadata =>
  pageMetadata({
    title: copy[locale].title,
    description: copy[locale].description,
    path: "/nosotros",
    locale,
    markdownPath: "/nosotros.md",
  });

// Un icono por servicio, en el mismo orden que `services` en src/lib/about.ts.
const serviceIcons = [Plane, Hotel, Luggage, Compass, Ship, Bus, ShieldCheck];
const stepIcons = [MessageCircle, SearchCheck, PlaneTakeoff];

const eyebrow = "text-xs font-bold uppercase tracking-[0.2em] text-brand-teal";
const sectionTitle = "mt-2 font-montserrat text-3xl font-extrabold tracking-tight text-brand-navy md:text-[2.75rem]";

export default function AboutView({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const common = commonCopy[locale];
  const { intro, services } = aboutCopy[locale];
  const steps = t.steps.map((step, index) => ({ ...step, Icon: stepIcons[index] ?? MessageCircle }));

  return (
    <main className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd("AboutPage", t.title, "/nosotros", t.description, locale)),
        }}
      />
      <Header locale={locale} />
      <section className="bg-brand-navy px-6 pb-16 pt-44 md:pt-48">
        <div className="mx-auto max-w-3xl">
          <Link
            href={localizePath("/", locale)}
            className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white"
          >
            <ArrowLeft size={16} />
            {common.backHome}
          </Link>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-cyan">{siteConfig.name}</p>
          <h1 className="mt-2 font-montserrat text-3xl font-extrabold text-white md:text-[2.75rem] tracking-tight">{t.title}</h1>
          <p className="mt-6 text-base leading-8 text-white/80 md:text-lg">{intro}</p>
          <p className="mt-4 text-base leading-8 text-white/80 md:text-lg">{t.local}</p>
        </div>
      </section>

      {/* Qué hacemos */}
      <section className="bg-brand-slate px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className={eyebrow}>{t.servicesEyebrow}</p>
            <h2 className={sectionTitle}>{t.servicesTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-brand-navy/60 md:text-lg">{t.servicesText}</p>
          </div>
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Plane;
              return (
                <li key={service} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-teal/10">
                    <Icon size={22} className="text-brand-teal" aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-brand-navy">{service}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className={eyebrow}>{t.howEyebrow}</p>
            <h2 className={sectionTitle}>{t.howTitle}</h2>
          </div>
          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map(({ Icon, title, text }, index) => (
              <li key={title} className="relative rounded-[2rem] border border-brand-slate bg-brand-slate/50 p-8">
                <span className="absolute right-8 top-8 font-montserrat text-5xl font-extrabold text-brand-teal/15" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-montserrat text-xl font-extrabold tracking-tight text-brand-navy">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-navy/60">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <MissionVisionValues locale={locale} />

      {/* Visítanos */}
      <section className="px-6 pb-20 md:pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 rounded-[2rem] bg-brand-navy p-8 text-white md:p-14 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-cyan">{t.visitEyebrow}</p>
            <h2 className="mt-2 font-montserrat text-3xl font-extrabold tracking-tight md:text-[2.75rem]">{t.visitTitle}</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">{t.visitText}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <WhatsAppButton
                message={t.visitMessage}
                origen="nosotros"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-7 py-4 text-sm font-bold uppercase tracking-wider text-brand-navy transition-transform hover:scale-[1.03]"
              >
                <MessageCircle size={18} aria-hidden="true" />
                {t.writeUs}
              </WhatsAppButton>
              <a
                href={siteConfig.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/70 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-brand-navy"
              >
                <Star size={18} aria-hidden="true" />
                {common.leaveReview}
              </a>
            </div>
          </div>
          <ul className="space-y-6 self-center">
            <li className="flex gap-4">
              <MapPin size={22} className="mt-1 shrink-0 text-brand-cyan" aria-hidden="true" />
              <div>
                <p className="font-semibold">{t.addressLabel}</p>
                <p className="text-white/70">
                  {address.street}, {address.postalCode} {address.locality}, {address.region}, {common.country}
                </p>
                <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm font-semibold text-brand-cyan hover:underline">
                  {t.viewMap}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock size={22} className="mt-1 shrink-0 text-brand-cyan" aria-hidden="true" />
              <div>
                <p className="font-semibold">{t.hoursLabel}</p>
                <p className="text-white/70">{common.officeHours}</p>
                <p className="text-white/70">{common.onlineHours}</p>
              </div>
            </li>
            <li className="flex gap-4">
              <Phone size={22} className="mt-1 shrink-0 text-brand-cyan" aria-hidden="true" />
              <div>
                <p className="font-semibold">{t.phoneLabel}</p>
                <a href={`tel:${siteConfig.phoneHref}`} className="text-white/70 hover:text-white">{siteConfig.phone}</a>
              </div>
            </li>
          </ul>
        </div>
      </section>
      <Footer locale={locale} />
    </main>
  );
}
