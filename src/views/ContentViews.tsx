import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentListPage from "@/components/seo/ContentListPage";
import TravelContentPage from "@/components/seo/TravelContentPage";
import {
  getActivePackages,
  getDestinationBySlug,
  getDestinations,
  getPackageBySlug,
  getPackages,
} from "@/lib/cms";
import { pageMetadata } from "@/lib/seo";
import { getContentJsonLd, getContentPath, getListJsonLd } from "@/lib/structured-data";
import { isExpired, type ContentPage } from "@/lib/travel-content";
import type { Locale } from "@/i18n/config";

/* ---------- Listados: /destinos y /paquetes (y /en/destinations, /en/packages) ---------- */

const listCopy = {
  destinations: {
    es: {
      eyebrow: "Destinos",
      title: "Destinos en República Dominicana",
      description:
        "Destinos que cotizamos desde Fantino: Punta Cana, Samaná, Bayahibe y más. Hoteles todo incluido, excursiones y traslados con asesoría personalizada.",
      intro:
        "Playas, naturaleza y resorts todo incluido. Elige tu destino y te preparamos una cotización a la medida con vuelos, hotel, traslados y excursiones.",
      empty: "Muy pronto publicaremos nuestros destinos. Mientras tanto, escríbenos y te ayudamos a planificar tu viaje.",
      whatsapp: "Hola Garcia Travel, quiero cotizar un viaje a otro destino.",
      breadcrumb: "Destinos",
    },
    en: {
      eyebrow: "Destinations",
      title: "Dominican Republic Destinations",
      description:
        "Dominican Republic destinations we plan trips to: Punta Cana, Samaná, Bayahibe and more. All-inclusive hotels, excursions and transfers with personal advice from a local travel agency.",
      intro:
        "Beaches, nature and all-inclusive resorts. Choose your destination and we'll prepare a tailor-made quote with flights, hotel, transfers and excursions.",
      empty: "We'll publish our destinations very soon. In the meantime, message us and we'll help you plan your trip.",
      whatsapp: "Hi Garcia Travel, I'd like a quote for a trip to another destination.",
      breadcrumb: "Destinations",
    },
  },
  packages: {
    es: {
      eyebrow: "Salidas vigentes",
      title: "Paquetes turísticos y promociones",
      description:
        "Paquetes turísticos y promociones vigentes de Garcia Travel Fantino: viajes nacionales e internacionales con vuelos, hotel y traslados. Cotiza por WhatsApp.",
      intro:
        "Estas son nuestras promociones con cupos disponibles. Si buscas otra fecha u otro destino, escríbenos y armamos el paquete a tu medida.",
      empty: "En este momento no hay promociones publicadas. Escríbenos por WhatsApp y te contamos las próximas salidas.",
      whatsapp: "Hola Garcia Travel, quiero saber qué paquetes y promociones tienen disponibles.",
      breadcrumb: "Paquetes",
    },
    en: {
      eyebrow: "Upcoming departures",
      title: "Vacation Packages and Travel Deals",
      description:
        "Current vacation packages and travel deals from Garcia Travel Fantino: trips within the Dominican Republic and abroad with flights, hotel and transfers. Get a quote on WhatsApp.",
      intro:
        "These are our deals with spots available. Looking for other dates or another destination? Message us and we'll build a package just for you.",
      empty: "There are no deals published right now. Message us on WhatsApp and we'll tell you about upcoming departures.",
      whatsapp: "Hi Garcia Travel, I'd like to know which packages and deals you have available.",
      breadcrumb: "Packages",
    },
  },
};

type ListKind = keyof typeof listCopy;
const listPath: Record<ListKind, string> = { destinations: "/destinos", packages: "/paquetes" };

export const contentListMetadata = (kind: ListKind, locale: Locale): Metadata => {
  const t = listCopy[kind][locale];
  return pageMetadata({ title: t.title, description: t.description, path: listPath[kind], locale });
};

export async function ContentListView({ kind, locale }: { kind: ListKind; locale: Locale }) {
  const t = listCopy[kind][locale];
  const pages = kind === "destinations" ? await getDestinations(locale) : await getActivePackages(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getListJsonLd(t.breadcrumb, listPath[kind], t.description, pages, locale)),
        }}
      />
      <ContentListPage
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
        pages={pages}
        emptyText={t.empty}
        whatsappMessage={t.whatsapp}
        locale={locale}
      />
    </>
  );
}

/* ---------- Detalle: /destinos/[slug] y /paquetes/[slug] (y en inglés) ---------- */

type DetailKind = "destination" | "package";

const findPage = (kind: DetailKind, slug: string, locale: Locale) =>
  kind === "destination" ? getDestinationBySlug(slug, locale) : getPackageBySlug(slug, locale);

export const contentStaticParams = async (kind: DetailKind) =>
  (kind === "destination" ? await getDestinations() : await getPackages()).map((page) => ({ slug: page.slug }));

export const contentMetadata = async (kind: DetailKind, slug: string, locale: Locale): Promise<Metadata> => {
  const page = await findPage(kind, slug, locale);
  if (!page) return {};

  return pageMetadata({
    title: page.metaTitle,
    absoluteTitle: true,
    description: page.description,
    path: getContentPath(page),
    locale,
    markdownPath: `${getContentPath(page)}.md`,
    image: { url: page.heroImage, alt: page.imageAlt },
    // Sin traducir al inglés: no se indexa la versión /en (tendría el texto en español).
    translated: page.translated !== false,
    noIndex: (kind === "package" && isExpired(page)) || (locale === "en" && page.translated === false),
  });
};

export async function ContentDetailView({ kind, slug, locale }: { kind: DetailKind; slug: string; locale: Locale }) {
  const page = await findPage(kind, slug, locale);
  if (!page) notFound();

  const others: ContentPage[] =
    kind === "destination" ? await getDestinations(locale) : await getActivePackages(locale);
  const related = others.filter((item) => item.slug !== page.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getContentJsonLd(page, locale)) }}
      />
      <TravelContentPage page={page} related={related} locale={locale} />
    </>
  );
}
