# Versión en inglés de la web

La web tiene dos idiomas:

| Español (principal) | Inglés |
| --- | --- |
| `/` | `/en` |
| `/destinos`, `/destinos/punta-cana` | `/en/destinations`, `/en/destinations/punta-cana` |
| `/paquetes`, `/paquetes/<promo>` | `/en/packages`, `/en/packages/<promo>` |
| `/nosotros` | `/en/about` |
| `/contacto` | `/en/contact` |
| `/privacidad`, `/terminos` | `/en/privacy`, `/en/terms` |
| `/blog`, `/blog/<artículo>` | `/en/blog`, `/en/blog/<artículo>` (solo artículos traducidos) |

## Cómo elige el idioma

- Si el navegador de la persona está en inglés (y no en español), al entrar a una página en
  español la web la lleva a la misma página en inglés (`src/proxy.ts`).
- Arriba a la derecha hay un botón **English / Español**. Lo que elija la persona se guarda en
  la cookie `idioma` y se respeta siempre.
- Google y las redes sociales nunca son redirigidos: ven las dos versiones, enlazadas entre sí
  con `hreflang` (en cada página y en `sitemap.xml`).

## Contenido del panel (/admin)

Cada destino, promoción, artículo del blog y testimonio tiene un bloque **Versión en inglés**
(en las promociones, en la pestaña **Inglés**).

- **Destinos y promociones:** rellena al menos *Title* y *Summary*. Si faltan, la página en
  inglés se muestra con el texto en español, con un aviso, y Google no la indexa.
- **Blog:** un artículo sale en `/en/blog` solo si tiene *Title* y *Summary* en inglés.
  Rellena también *Content*; si no, se muestra el texto en español.
- **Testimonios:** si no hay traducción, se muestra la opinión original.

Los textos fijos de la web (portada, menús, botones, páginas legales) están en el código:
cada componente tiene sus textos `es` y `en` juntos. Las direcciones en inglés se definen en
`src/i18n/config.ts`.
