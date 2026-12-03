"use client";

import React from "react";
import { Eye, Gem, HeartHandshake, Target } from "lucide-react";
import { motion } from "motion/react";
import { aboutCopy } from "@/lib/about";
import type { Locale } from "@/i18n/config";

const copy = {
  es: { eyebrow: "Nuestra esencia", title: "Misión, visión y valores", mission: "Misión", vision: "Visión", values: "Valores" },
  en: { eyebrow: "Who we are", title: "Mission, vision and values", mission: "Mission", vision: "Vision", values: "Values" },
};

const MissionVisionValues = ({ locale = "es" }: { locale?: Locale }) => {
  const t = copy[locale];
  const { mission, vision, values } = aboutCopy[locale];
  return (
    <section className="bg-white px-6 py-24" id="mision">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 max-w-3xl">
          <p className="text-brand-teal text-xs font-bold tracking-[0.2em] uppercase mb-3">{t.eyebrow}</p>
          <h2 className="text-3xl md:text-[2.75rem] font-extrabold text-brand-navy font-montserrat leading-tight tracking-tight">{t.title}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          <motion.article data-reveal initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl border border-brand-slate bg-brand-slate p-8 shadow-sm">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal text-white"><Target size={24} /></div>
            <h3 className="mb-4 text-xl font-extrabold text-brand-navy font-montserrat tracking-tight">{t.mission}</h3>
            <p className="text-sm leading-relaxed text-brand-navy/70">{mission}</p>
          </motion.article>

          <motion.article data-reveal initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="rounded-2xl bg-brand-teal p-8 text-white shadow-xl shadow-brand-teal/20">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-brand-gold"><Eye size={24} /></div>
            <h3 className="mb-4 text-xl font-extrabold font-montserrat tracking-tight">{t.vision}</h3>
            <p className="text-sm leading-relaxed text-white/85">{vision}</p>
          </motion.article>

          <motion.article data-reveal initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="rounded-2xl border border-brand-slate bg-white p-8 shadow-sm">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gold text-brand-navy"><HeartHandshake size={24} /></div>
            <h3 className="mb-5 text-xl font-extrabold text-brand-navy font-montserrat tracking-tight">{t.values}</h3>
            <div className="flex flex-wrap gap-3">
              {values.map((value) => (
                <span key={value} className="inline-flex items-center gap-2 rounded-full border border-brand-teal/15 bg-brand-teal/5 px-4 py-2 text-xs font-bold uppercase tracking-wide text-brand-navy"><Gem size={14} className="text-brand-teal" />{value}</span>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionValues;
