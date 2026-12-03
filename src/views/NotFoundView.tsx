import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PelicanoBicicleta from "@/components/ui/PelicanoBicicleta";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { commonCopy } from "@/i18n/common";
import { localizePath, type Locale } from "@/i18n/config";

const es = {
  metaTitle: "Página no encontrada",
  title: "Este destino no existe",
  text: "La página que buscas se fue de viaje. Vuelve al inicio o escríbenos y te ayudamos a encontrar tu próximo destino.",
  message: "Hola Garcia Travel, estaba buscando algo en la web y no lo encontré. ¿Me pueden ayudar?",
};

const copy: Record<Locale, typeof es> = {
  es,
  en: {
    metaTitle: "Page not found",
    title: "This destination doesn't exist",
    text: "The page you're looking for has gone on vacation. Go back to the home page or message us and we'll help you find your next destination.",
    message: "Hi Garcia Travel, I was looking for something on your website and couldn't find it. Can you help me?",
  },
};

export const notFoundMetadata = (locale: Locale): Metadata => ({
  title: copy[locale].metaTitle,
  robots: { index: false, follow: true },
});

export default function NotFoundView({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const common = commonCopy[locale];
  return (
    <main className="relative">
      <Header locale={locale} alternateHref={localizePath("/", locale === "es" ? "en" : "es")} />
      <section className="flex min-h-[80vh] flex-col items-center justify-center bg-brand-navy px-6 pb-20 pt-44 md:pt-48 text-center">
        <PelicanoBicicleta width={420} height={294} className="w-64 md:w-96" />
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-cyan">Error 404</p>
        <h1 className="mt-2 font-montserrat text-3xl font-extrabold text-white md:text-[2.75rem] tracking-tight">
          {t.title}
        </h1>
        <p className="mt-4 max-w-md text-white/75">
          {t.text}
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href={localizePath("/", locale)}
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-xs font-bold uppercase tracking-widest text-brand-navy transition-colors hover:bg-brand-cyan"
          >
            {common.backHome}
          </Link>
          <a
            href={getWhatsAppUrl(t.message)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold px-8 py-4 text-xs font-bold uppercase tracking-widest text-brand-navy transition-colors hover:bg-brand-gold/90"
          >
            <MessageCircle size={18} />
            {common.whatsappCta}
          </a>
        </div>
      </section>
      <Footer locale={locale} />
    </main>
  );
}
