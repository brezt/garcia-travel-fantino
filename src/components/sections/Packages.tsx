"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Sun } from "lucide-react";
import { motion } from "motion/react";
import { openWhatsApp } from "@/lib/whatsapp";
import type { Locale } from "@/i18n/config";

const es = {
  title: "Paquetes curados",
  subtitle: "Diseñados para transformar tu próxima aventura por el mundo.",
  topSeller: "Top Ventas",
  romanticTop: "Escapada",
  romanticBottom: "romántica",
  romanticAlt: "Escapada romántica",
  adultsOnly: "Resorts Solo Adultos",
  spa: "Spa & Cenas en la Playa",
  romanticMessage: "Hola, me interesa el paquete de Escapada Romántica. ¿Podrían enviarme más detalles?",
  discover: "Descubrir",
  adventure: "Aventura extrema",
  adventureText: "Explora, surfea y siente la adrenalina en las montañas.",
  adventureMessage: "Hola, quiero cotizar un viaje de Aventura Extrema.",
  details: "Ver Detalles",
  family: "Felicidad familiar",
  familyText: "Diversión para niños y descanso total para los padres.",
  familyMessage: "Hola, quisiera información sobre paquetes de viaje familiares en resorts.",
  resorts: "Resorts",
  worldTop: "Mundo",
  worldBottom: "global",
  worldAlt: "Mundo Global",
  worldText: "Cruceros, Europa, Asia y América Latina. Asesoría de visado y seguro de viaje.",
  worldMessage: "Hola, estoy interesado/a en un viaje internacional Mundo Global. ¿Podrían asesorarme?",
  ask: "Consultar",
};

const copy: Record<Locale, typeof es> = {
  es,
  en: {
    title: "Curated packages",
    subtitle: "Designed to turn your next trip into an adventure.",
    topSeller: "Best seller",
    romanticTop: "Romantic",
    romanticBottom: "getaway",
    romanticAlt: "Romantic getaway",
    adultsOnly: "Adults-only resorts",
    spa: "Spa & dinners on the beach",
    romanticMessage: "Hi, I'm interested in the Romantic Getaway package. Could you send me more details?",
    discover: "Discover",
    adventure: "Extreme adventure",
    adventureText: "Explore, surf and feel the adrenaline in the mountains.",
    adventureMessage: "Hi, I'd like a quote for an Extreme Adventure trip.",
    details: "View details",
    family: "Family fun",
    familyText: "Fun for the kids and total relaxation for the parents.",
    familyMessage: "Hi, I'd like information about family vacation packages at resorts.",
    resorts: "Resorts",
    worldTop: "Around the",
    worldBottom: "world",
    worldAlt: "Around the world",
    worldText: "Cruises, Europe, Asia and Latin America. Visa and travel insurance advice.",
    worldMessage: "Hi, I'm interested in an international trip. Could you advise me?",
    ask: "Ask us",
  },
};

const Packages = ({ locale = "es" }: { locale?: Locale }) => {
  const t = copy[locale];
  return (
    <section className="py-20 px-6 bg-white" id="paquetes">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-brand-navy font-montserrat mb-2 tracking-tight">{t.title}</h2>
          <p className="text-brand-navy/60 text-sm">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div data-reveal initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-[2rem] border border-brand-slate overflow-hidden flex flex-col sm:flex-row shadow-sm hover:shadow-xl transition-all h-[350px]">
            <div className="w-full sm:w-[45%] relative h-48 sm:h-full">
              <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider z-10 border border-white/30">{t.topSeller}</span>
              <Image src="https://images.unsplash.com/photo-1543731068-7e0f5beff43a?q=80&w=1974&auto=format&fit=crop" alt={t.romanticAlt} fill sizes="(min-width: 768px) 23vw, 100vw" className="object-cover" />
            </div>
            <div className="p-8 flex flex-col justify-center flex-1">
              <h3 className="text-2xl font-extrabold text-brand-navy font-montserrat leading-tight mb-1 tracking-tight">{t.romanticTop}</h3>
              <h3 className="text-2xl font-extrabold text-brand-teal font-montserrat leading-tight mb-4 tracking-tight">{t.romanticBottom}</h3>
              <div className="flex items-center gap-2 text-xs text-brand-navy/60 mb-2"><MapPin size={14} className="text-brand-teal" />{t.adultsOnly}</div>
              <div className="flex items-center gap-2 text-xs text-brand-navy/60 mb-6"><Sun size={14} className="text-brand-teal" />{t.spa}</div>
              <button onClick={() => openWhatsApp(t.romanticMessage, "paquetes")} className="bg-brand-teal text-white text-xs font-bold px-6 py-3 rounded-full uppercase tracking-wider hover:bg-brand-teal/90 transition-colors w-max">{t.discover}</button>
            </div>
          </motion.div>

          <motion.div data-reveal initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white rounded-[2rem] border border-brand-slate overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all h-[350px]">
            <div className="p-8 pb-4">
              <div className="w-8 h-8 bg-brand-gold rounded-full flex items-center justify-center mb-4"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></div>
              <h3 className="text-2xl font-extrabold text-brand-navy font-montserrat leading-tight mb-2 tracking-tight">{t.adventure}</h3>
              <p className="text-xs text-brand-navy/60 mb-4 max-w-sm">{t.adventureText}</p>
            </div>
            <div className="relative flex-1 m-4 mt-0 rounded-2xl overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?q=80&w=2070&auto=format&fit=crop" alt={t.adventure} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <button onClick={() => openWhatsApp(t.adventureMessage, "paquetes")} className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-4 py-2 rounded-full border border-white/30 hover:bg-white/40 transition-colors">{t.details}</button>
            </div>
          </motion.div>

          <motion.div data-reveal initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-brand-slate/50 rounded-[2rem] overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all h-[350px]">
            <div className="p-8 pb-4">
              <h3 className="text-2xl font-extrabold text-brand-navy font-montserrat leading-tight mb-2 tracking-tight">{t.family}</h3>
              <p className="text-xs text-brand-navy/60 mb-4 max-w-sm">{t.familyText}</p>
            </div>
            <div className="relative flex-1 m-4 mt-0 rounded-2xl overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1974&auto=format&fit=crop" alt={t.family} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <button onClick={() => openWhatsApp(t.familyMessage, "paquetes")} className="absolute bottom-4 right-4 bg-white text-brand-navy text-[10px] font-bold px-4 py-2 rounded-full shadow-lg hover:bg-brand-slate transition-colors flex items-center gap-2"><Sun size={12} className="text-brand-gold" />{t.resorts}</button>
            </div>
          </motion.div>

          <motion.div data-reveal initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="bg-[#1A1A1A] rounded-[2rem] overflow-hidden flex flex-col sm:flex-row shadow-sm hover:shadow-xl transition-all h-[350px]">
            <div className="p-8 flex flex-col justify-center flex-1 order-2 sm:order-1">
              <h3 className="text-2xl font-extrabold text-white font-montserrat leading-tight mb-1 tracking-tight">{t.worldTop}</h3>
              <h3 className="text-2xl font-extrabold text-white font-montserrat leading-tight mb-4 tracking-tight">{t.worldBottom}</h3>
              <p className="text-xs text-white/60 mb-6 max-w-[180px]">{t.worldText}</p>
              <button onClick={() => openWhatsApp(t.worldMessage, "paquetes")} className="bg-brand-cyan text-brand-navy text-[10px] font-black px-6 py-3 rounded-full uppercase tracking-wider hover:bg-white transition-colors w-max">{t.ask}</button>
            </div>
            <div className="w-full sm:w-[45%] relative h-48 sm:h-full order-1 sm:order-2">
              <Image src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop" alt={t.worldAlt} fill sizes="(min-width: 768px) 23vw, 100vw" className="object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Packages;
