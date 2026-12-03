import type { Metadata } from "next";
import LegalPage from "@/components/seo/LegalPage";
import { siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import {
  LEGAL_UPDATED_LABEL,
  LEGAL_UPDATED_LABEL_EN,
  privacySections,
  privacySectionsEn,
  termsSections,
  termsSectionsEn,
} from "@/lib/legal";
import type { Locale } from "@/i18n/config";

const legalCopy = {
  privacy: {
    path: "/privacidad",
    es: {
      title: "Política de privacidad",
      description: `Cómo ${siteConfig.name} recopila, usa y protege los datos personales de sus clientes y visitantes.`,
      sections: privacySections,
      updated: LEGAL_UPDATED_LABEL,
    },
    en: {
      title: "Privacy policy",
      description: `How ${siteConfig.name} collects, uses and protects the personal data of its clients and visitors.`,
      sections: privacySectionsEn,
      updated: LEGAL_UPDATED_LABEL_EN,
    },
  },
  terms: {
    path: "/terminos",
    es: {
      title: "Términos y condiciones",
      description: `Condiciones de uso de la web y de contratación de servicios de viaje con ${siteConfig.name}.`,
      sections: termsSections,
      updated: LEGAL_UPDATED_LABEL,
    },
    en: {
      title: "Terms and conditions",
      description: `Terms of use of the website and of booking travel services with ${siteConfig.name}.`,
      sections: termsSectionsEn,
      updated: LEGAL_UPDATED_LABEL_EN,
    },
  },
};

type LegalKind = keyof typeof legalCopy;

export const legalMetadata = (kind: LegalKind, locale: Locale): Metadata => {
  const { path } = legalCopy[kind];
  const t = legalCopy[kind][locale];
  return pageMetadata({ title: t.title, description: t.description, path, locale, markdownPath: `${path}.md` });
};

export function LegalView({ kind, locale }: { kind: LegalKind; locale: Locale }) {
  const { path } = legalCopy[kind];
  const t = legalCopy[kind][locale];
  return <LegalPage path={path} title={t.title} updatedAt={t.updated} sections={t.sections} locale={locale} />;
}
