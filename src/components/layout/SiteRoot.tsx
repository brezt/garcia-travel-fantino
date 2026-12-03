import Script from "next/script";
import MotionProvider from "@/components/providers/MotionProvider";
import WebMcpTools from "@/components/agents/WebMcpTools";
import Analytics from "@/components/analytics/Analytics";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import { getSiteJsonLd } from "@/lib/structured-data";
import { htmlLang, type Locale } from "@/i18n/config";

/**
 * <html> y <body> de la web pública. Cada idioma tiene su propio layout raíz
 * (src/app/(es)/layout.tsx y src/app/en/layout.tsx) para que <html lang> sea correcto.
 */
export default function SiteRoot({
  children,
  locale,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
}>) {
  return (
    <html lang={htmlLang[locale]} suppressHydrationWarning className="h-full scroll-smooth">
      <body
        suppressHydrationWarning
        className="font-inter antialiased min-h-full flex flex-col bg-brand-slate text-brand-navy"
      >
        <noscript>
          {/* Sin JavaScript las animaciones de entrada no se ejecutan: mostrar el contenido igual. */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getSiteJsonLd(locale)) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <WhatsAppFloat locale={locale} />
        <WebMcpTools />
        <Analytics />
      </body>
      <Script id="extension-attribute-cleanup">
        {`
          (() => {
            const blockedAttribute = /^(bis_|processed_|data-new-gr-c-s-check-loaded$|data-gr-ext-installed$)/;

            const cleanElement = (element) => {
              if (!element || !element.attributes) return;

              for (const attribute of Array.from(element.attributes)) {
                if (blockedAttribute.test(attribute.name)) {
                  element.removeAttribute(attribute.name);
                }
              }
            };

            const cleanTree = (root) => {
              cleanElement(root);
              if (root && root.querySelectorAll) {
                root.querySelectorAll("*").forEach(cleanElement);
              }
            };

            cleanTree(document.documentElement);

            const observer = new MutationObserver((mutations) => {
              for (const mutation of mutations) {
                if (mutation.type === "attributes") {
                  cleanElement(mutation.target);
                }

                for (const node of mutation.addedNodes || []) {
                  if (node.nodeType === 1) cleanTree(node);
                }
              }
            });

            observer.observe(document.documentElement, {
              attributes: true,
              childList: true,
              subtree: true,
            });

            document.addEventListener("DOMContentLoaded", () => cleanTree(document.documentElement), { once: true });
            window.addEventListener("load", () => cleanTree(document.documentElement), { once: true });
            window.setTimeout(() => observer.disconnect(), 10000);
          })();
        `}
      </Script>
    </html>
  );
}
