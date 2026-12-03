import Link from "next/link";
import type { PostSummary } from "@/lib/cms";
import PostCard from "@/components/blog/PostCard";
import { localizePath, type Locale } from "@/i18n/config";

const copy = {
  es: { eyebrow: "Blog de viajes", title: "Ideas para tu próximo viaje", all: "Ver todo el blog" },
  en: { eyebrow: "Travel blog", title: "Ideas for your next trip", all: "Read the blog" },
};

/** Últimas entradas del blog. No se muestra si todavía no hay ninguna. */
const LatestPosts = ({ posts, locale = "es" }: { posts: PostSummary[]; locale?: Locale }) => {
  if (posts.length === 0) return null;
  const t = copy[locale];

  return (
    <section className="bg-white px-6 py-20" id="blog">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">{t.eyebrow}</p>
            <h2 className="font-montserrat text-3xl font-extrabold text-brand-navy md:text-[2.75rem] tracking-tight">
              {t.title}
            </h2>
          </div>
          <Link
            href={localizePath("/blog", locale)}
            className="inline-flex w-max items-center justify-center rounded-full bg-brand-slate px-7 py-4 text-xs font-bold uppercase tracking-widest text-brand-navy transition-colors hover:bg-brand-cyan"
          >
            {t.all}
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestPosts;
