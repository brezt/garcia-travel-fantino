import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getPageJsonLd } from "@/lib/structured-data";
import { commonCopy } from "@/i18n/common";
import { localizePath, type Locale } from "@/i18n/config";

type LegalPageProps = {
  title: string;
  path: string;
  updatedAt: string;
  sections: { title: string; body: string[] }[];
  locale?: Locale;
};

const LegalPage = ({ title, path, updatedAt, sections, locale = "es" }: LegalPageProps) => (
  <main className="relative">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(getPageJsonLd("WebPage", title, path, undefined, locale)) }}
    />
    <Header locale={locale} />
    <section className="bg-brand-navy px-6 pb-16 pt-44 md:pt-48">
      <div className="mx-auto max-w-3xl">
        <Link
          href={localizePath("/", locale)}
          className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white"
        >
          <ArrowLeft size={16} />
          {commonCopy[locale].backHome}
        </Link>
        <h1 className="font-montserrat text-3xl font-extrabold text-white md:text-[2.75rem] tracking-tight">{title}</h1>
        <p className="mt-4 text-sm text-white/60">
          {locale === "en" ? "Last updated" : "Última actualización"}: {updatedAt}
        </p>
      </div>
    </section>
    <section className="px-6 py-16">
      <div className="mx-auto max-w-3xl space-y-10">
        {sections.map((section) => (
          <article key={section.title}>
            <h2 className="mb-3 font-montserrat text-xl font-extrabold text-brand-navy tracking-tight">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mb-3 leading-7 text-brand-navy/75">
                {paragraph}
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>
    <Footer locale={locale} />
  </main>
);

export default LegalPage;
