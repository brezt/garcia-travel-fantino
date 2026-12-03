import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PostCard from "@/components/blog/PostCard";
import { getPosts } from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { getPageJsonLd } from "@/lib/structured-data";
import type { Locale } from "@/i18n/config";

const es = {
  title: "Blog de viajes",
  description:
    "Consejos, destinos y novedades de viaje de Garcia Travel Fantino para planificar tu próxima aventura.",
  heading: "Ideas para tu próximo viaje",
  empty: "Muy pronto compartiremos aquí consejos y novedades de viaje.",
};

const copy: Record<Locale, typeof es> = {
  es,
  en: {
    title: "Travel blog",
    description:
      "Travel tips, Dominican Republic destinations and news from Garcia Travel Fantino to help you plan your next trip.",
    heading: "Ideas for your next trip",
    empty: "We'll be sharing travel tips and news in English here very soon.",
  },
};

export const blogMetadata = async (locale: Locale): Promise<Metadata> => {
  // El blog en inglés no se indexa mientras no tenga artículos traducidos.
  const empty = locale === "en" && (await getPosts(1, locale)).length === 0;
  return pageMetadata({
    title: copy[locale].title,
    description: copy[locale].description,
    path: "/blog",
    locale,
    markdownPath: "/blog.md",
    noIndex: empty,
  });
};

export default async function BlogView({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const posts = await getPosts(50, locale);

  return (
    <main className="relative bg-brand-slate">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd("CollectionPage", t.title, "/blog", t.description, locale)),
        }}
      />
      <Header locale={locale} />
      <section className="bg-brand-navy px-6 pb-16 pt-44 md:pt-48 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-cyan">{t.title}</p>
        <h1 className="mt-2 font-montserrat text-3xl font-extrabold text-white md:text-5xl tracking-tight">
          {t.heading}
        </h1>
      </section>
      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} locale={locale} />
              ))}
            </div>
          ) : (
            <p className="mx-auto max-w-xl text-center text-brand-navy/70">
              {t.empty}
            </p>
          )}
        </div>
      </section>
      <Footer locale={locale} />
    </main>
  );
}
