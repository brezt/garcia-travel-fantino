import { defineArrayMember, defineField } from "sanity";

export const imageWithAlt = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Texto alternativo",
        description: "Describe la foto en una frase (ayuda a Google y a personas con lectores de pantalla).",
        type: "string",
      }),
    ],
  });

export const slugField = defineField({
  name: "slug",
  title: "Dirección de la página",
  description: "Se genera a partir del título. Ejemplo: punta-cana",
  type: "slug",
  options: { source: "title", maxLength: 96 },
  validation: (rule) => rule.required(),
});

export const sectionsField = defineField({
  name: "sections",
  title: "Bloques de texto",
  type: "array",
  of: [
    defineArrayMember({
      type: "object",
      name: "section",
      title: "Bloque",
      fields: [
        defineField({ name: "title", title: "Título", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "body", title: "Texto", type: "text", rows: 4, validation: (rule) => rule.required() }),
      ],
    }),
  ],
});

export const faqField = defineField({
  name: "faq",
  title: "Preguntas frecuentes",
  type: "array",
  of: [
    defineArrayMember({
      type: "object",
      name: "faqItem",
      title: "Pregunta",
      fields: [
        defineField({ name: "question", title: "Pregunta", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "answer", title: "Respuesta", type: "text", rows: 3, validation: (rule) => rule.required() }),
      ],
      preview: { select: { title: "question" } },
    }),
  ],
});

export const documentsField = defineField({
  name: "documents",
  title: "Documentos descargables",
  description: "PDF o imágenes que el cliente puede descargar desde la página (itinerario, condiciones, flyer). Son públicos.",
  type: "array",
  of: [
    defineArrayMember({
      type: "file",
      name: "documento",
      title: "Documento",
      fields: [
        defineField({
          name: "title",
          title: "Nombre que verá el cliente",
          type: "string",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
  ],
});

export const contentFields = [
  defineField({ name: "title", title: "Título", type: "string", validation: (rule) => rule.required() }),
  slugField,
  defineField({
    name: "shortTitle",
    title: "Título corto",
    description: "Para botones y tarjetas. Ejemplo: Punta Cana",
    type: "string",
  }),
  defineField({
    name: "eyebrow",
    title: "Etiqueta superior",
    description: "Texto pequeño sobre el título. Ejemplo: Destino todo incluido",
    type: "string",
  }),
  defineField({ name: "location", title: "Ubicación", type: "string" }),
  defineField({
    name: "description",
    title: "Resumen",
    description: "Una o dos frases. Se usa en Google y al compartir en redes.",
    type: "text",
    rows: 3,
    validation: (rule) => rule.required().max(300),
  }),
  imageWithAlt("heroImage", "Foto principal"),
  defineField({
    name: "highlights",
    title: "Puntos destacados",
    type: "array",
    of: [defineArrayMember({ type: "string" })],
  }),
  sectionsField,
  faqField,
  defineField({
    name: "whatsappMessage",
    title: "Mensaje de WhatsApp",
    description: "Texto que se escribe solo cuando el cliente pulsa el botón de WhatsApp.",
    type: "text",
    rows: 3,
  }),
];

const englishHelp =
  "Textos para la versión en inglés de la web (/en). Si dejas el título o el resumen vacíos, la página en inglés muestra el texto en español y Google no la indexa.";

/** Bloque «Versión en inglés» para destinos y paquetes. `promo` añade fechas y precio. */
export const englishContentField = ({ promo = false } = {}) =>
  defineField({
    name: "en",
    title: "Versión en inglés",
    description: englishHelp,
    type: "object",
    options: { collapsible: true, collapsed: true },
    fields: [
      defineField({ name: "title", title: "Title (título en inglés)", type: "string" }),
      defineField({ name: "shortTitle", title: "Short title (título corto)", type: "string" }),
      defineField({ name: "eyebrow", title: "Eyebrow (etiqueta superior)", type: "string" }),
      defineField({ name: "location", title: "Location (ubicación)", type: "string" }),
      defineField({
        name: "description",
        title: "Summary (resumen)",
        description: "One or two sentences for Google and social media.",
        type: "text",
        rows: 3,
        validation: (rule) => rule.max(300),
      }),
      defineField({ name: "imageAlt", title: "Photo description (texto alternativo de la foto)", type: "string" }),
      ...(promo
        ? [
            defineField({ name: "duration", title: "Travel dates (fechas del viaje)", description: "Example: August 7 to 11, 2026", type: "string" }),
            defineField({ name: "price", title: "Price (precio)", description: "Example: USD 850 per person (double room)", type: "string" }),
          ]
        : []),
      defineField({
        name: "highlights",
        title: "Highlights (puntos destacados)",
        type: "array",
        of: [defineArrayMember({ type: "string" })],
      }),
      { ...sectionsField, title: "Text blocks (bloques de texto)" },
      { ...faqField, title: "FAQ (preguntas frecuentes)" },
      defineField({
        name: "whatsappMessage",
        title: "WhatsApp message (mensaje de WhatsApp)",
        type: "text",
        rows: 3,
      }),
    ],
  });
