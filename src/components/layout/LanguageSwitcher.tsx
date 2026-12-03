"use client";

import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { commonCopy } from "@/i18n/common";
import { hasEnglishVersion, htmlLang, localizePath, LOCALE_COOKIE, toSpanishPath, type Locale } from "@/i18n/config";

type LanguageSwitcherProps = {
  locale: Locale;
  /** Dirección en el otro idioma, si no es la equivalente directa (por ejemplo, un artículo sin traducción). */
  alternateHref?: string;
  /** Muestra solo "EN" / "ES". */
  short?: boolean;
  className?: string;
};

/** Dirección equivalente de la página actual en el otro idioma. */
export const alternatePathFor = (pathname: string, locale: Locale) => {
  if (locale === "en") return toSpanishPath(pathname);
  return hasEnglishVersion(pathname) ? localizePath(pathname, "en") : "/en";
};

/**
 * Enlace ES / EN. Guarda el idioma elegido en una cookie para que la web no vuelva
 * a cambiarlo según el idioma del navegador.
 */
const LanguageSwitcher = ({ locale, alternateHref, short = false, className }: LanguageSwitcherProps) => {
  const pathname = usePathname() || "/";
  const target: Locale = locale === "es" ? "en" : "es";
  const href = alternateHref ?? alternatePathFor(pathname, locale);
  const copy = commonCopy[locale];

  const rememberChoice = () => {
    document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <a
      href={href}
      hrefLang={htmlLang[target]}
      lang={htmlLang[target]}
      onClick={rememberChoice}
      aria-label={copy.switchAria}
      title={copy.switchAria}
      className={`inline-flex items-center gap-1.5 ${className ?? ""}`}
    >
      <Globe size={14} aria-hidden="true" />
      {short ? copy.switchShort : copy.switchLabel}
    </a>
  );
};

export default LanguageSwitcher;
