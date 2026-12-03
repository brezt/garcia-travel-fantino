"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { openWhatsApp } from "@/lib/whatsapp";
import { localizePath, type Locale } from "@/i18n/config";

const es = {
  eyebrow: "Destinos Estrella",
  title: "Explora lo inexplorado",
  popular: "Más popular",
  puntaCana: "El destino ideal para playas de arena blanca y resorts todo incluido de primera categoría.",
  discover: "Descubrir",
  samana: "Santuario de ballenas y naturaleza.",
  viewDestination: "Ver destino",
  bayahibe: "Aguas cristalinas y ambiente sereno.",
  puertoPlata: "Cultura, teleférico y encanto colonial.",
  puertoPlataMessage: "Hola, me interesa obtener información sobre viajes a Puerto Plata.",
  puertoPlataAria: "Cotizar un viaje a Puerto Plata por WhatsApp",
  internationalTop: "Viajes",
  internationalBottom: "internacionales",
  international: "Cruceros y destinos globales desde Fantino para el mundo.",
  internationalMessage: "Hola, me interesan las opciones de viajes internacionales y cruceros.",
  learnMore: "Conocer más",
};

const copy: Record<Locale, typeof es> = {
  es,
  en: {
    eyebrow: "Star destinations",
    title: "Explore the unexplored",
    popular: "Most popular",
    puntaCana: "The perfect destination for white-sand beaches and top-tier all-inclusive resorts.",
    discover: "Discover",
    samana: "Whale sanctuary and unspoiled nature.",
    viewDestination: "View destination",
    bayahibe: "Crystal-clear water and a calm atmosphere.",
    puertoPlata: "Culture, cable car and colonial charm.",
    puertoPlataMessage: "Hi, I'd like information about trips to Puerto Plata.",
    puertoPlataAria: "Get a quote for Puerto Plata on WhatsApp",
    internationalTop: "International",
    internationalBottom: "travel",
    international: "Cruises and destinations around the world, from the Dominican Republic.",
    internationalMessage: "Hi, I'm interested in international trips and cruises.",
    learnMore: "Learn more",
  },
};

const Destinations = ({ locale = "es" }: { locale?: Locale }) => {
  const t = copy[locale];
  return (
    <section className="py-20 px-6 bg-brand-slate" id="destinos">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-brand-teal text-xs font-bold tracking-[0.2em] uppercase mb-2">
            {t.eyebrow}
          </p>
          <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-brand-navy font-montserrat tracking-tight">
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-4 md:h-[600px]">
          <motion.div
            data-reveal initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group min-h-[250px]"
          >
            <Image
              src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2068&auto=format&fit=crop"
              alt="Punta Cana"
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <span className="bg-brand-teal text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                {t.popular}
              </span>
              <h3 className="text-3xl font-extrabold text-white font-montserrat tracking-tight">
                Punta Cana
              </h3>
              <p className="text-white/80 text-sm mt-2 max-w-md">
                {t.puntaCana}
              </p>
              <Link
                href={localizePath("/destinos/punta-cana", locale)}
                className="mt-4 inline-flex bg-white text-brand-navy text-xs font-bold px-6 py-2 rounded-full uppercase tracking-wider hover:bg-brand-teal hover:text-white transition-colors"
              >
                {t.discover}
              </Link>
            </div>
          </motion.div>

          <motion.div
            data-reveal initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden group min-h-[200px]"
          >
            <Image
              src="https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=1200&q=80"
              alt="Samaná"
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <h3 className="text-xl font-extrabold text-white font-montserrat tracking-tight">
                Samaná
              </h3>
              <p className="text-white/80 text-xs mt-1">
                {t.samana}
              </p>
              <Link
                href={localizePath("/destinos/samana", locale)}
                className="mt-3 inline-flex text-[10px] font-bold uppercase tracking-widest text-brand-cyan hover:text-white"
              >
                {t.viewDestination}
              </Link>
            </div>
          </motion.div>

          <motion.div
            data-reveal initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-1 md:row-span-1 relative rounded-3xl overflow-hidden group min-h-[200px]"
          >
            <Image
              src="https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=2000&auto=format&fit=crop"
              alt="Bayahibe"
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <h3 className="text-xl font-extrabold text-white font-montserrat tracking-tight">
                Bayahibe
              </h3>
              <p className="text-white/80 text-xs mt-1">
                {t.bayahibe}
              </p>
              <Link
                href={localizePath("/destinos/bayahibe", locale)}
                className="mt-3 inline-flex text-[10px] font-bold uppercase tracking-widest text-brand-cyan hover:text-white"
              >
                {t.viewDestination}
              </Link>
            </div>
          </motion.div>

          <motion.div
            data-reveal initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 md:row-span-1 relative rounded-3xl overflow-hidden group min-h-[200px]"
          >
            <Image
              src="/images/hero-beach.webp"
              alt="Puerto Plata"
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 w-full flex justify-between items-end">
              <div>
                <h3 className="text-2xl font-extrabold text-white font-montserrat tracking-tight">
                  Puerto Plata
                </h3>
                <p className="text-white/80 text-sm mt-1">
                  {t.puertoPlata}
                </p>
              </div>
              <button
                onClick={() =>
                  openWhatsApp(t.puertoPlataMessage, "destinos")
                }
                aria-label={t.puertoPlataAria}
                className="text-brand-teal hover:text-white transition-colors"
              >
                <ArrowRight size={24} />
              </button>
            </div>
          </motion.div>

          <motion.div
            data-reveal initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-1 md:row-span-1 bg-brand-teal rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden group min-h-[200px]"
          >
            <div className="absolute right-[-20%] bottom-[-20%] opacity-10">
              <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <h3 className="text-2xl font-extrabold text-white font-montserrat leading-tight mb-3 relative z-10 tracking-tight">
              {t.internationalTop}
              <br />
              {t.internationalBottom}
            </h3>
            <p className="text-white/80 text-xs mb-6 relative z-10">
              {t.international}
            </p>
            <button
              onClick={() =>
                openWhatsApp(t.internationalMessage, "destinos")
              }
              className="bg-white text-brand-teal text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-wider self-start relative z-10 hover:bg-brand-navy hover:text-white transition-colors"
            >
              {t.learnMore}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Destinations;
