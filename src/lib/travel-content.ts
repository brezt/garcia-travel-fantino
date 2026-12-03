import { getSiteUrl, siteConfig } from "@/lib/site";
import type { Locale } from "@/i18n/config";

export type ContentPage = {
  slug: string;
  type: "destination" | "package";
  title: string;
  shortTitle: string;
  metaTitle: string;
  description: string;
  heroImage: string;
  imageAlt: string;
  eyebrow: string;
  location: string;
  duration?: string;
  price?: string;
  /** Último día de la promoción (AAAA-MM-DD). Después de esta fecha se oculta de la portada. */
  validUntil?: string;
  /** Se muestra como promoción destacada en la portada. */
  featured?: boolean;
  /** Flyer horizontal de la promoción. */
  promoImage?: string;
  documents?: {
    title: string;
    url: string;
  }[];
  highlights: string[];
  sections: {
    title: string;
    body: string;
  }[];
  faq: {
    question: string;
    answer: string;
  }[];
  whatsappMessage: string;
  /** Fecha de la última edición (la pone el panel). */
  updatedAt?: string;
  /** Textos en inglés (los que falten se muestran en español). */
  en?: ContentTranslation;
  /**
   * Si esta versión está realmente en el idioma pedido. Un destino del panel sin
   * textos en inglés se muestra en /en con el texto en español, pero sin indexar.
   */
  translated?: boolean;
};

/** Campos de un destino o paquete que se pueden traducir. */
export type ContentTranslation = Partial<
  Pick<
    ContentPage,
    | "title"
    | "shortTitle"
    | "description"
    | "imageAlt"
    | "eyebrow"
    | "location"
    | "duration"
    | "price"
    | "highlights"
    | "sections"
    | "faq"
    | "whatsappMessage"
  >
>;

const filled = <T,>(value: T | undefined): value is T =>
  Array.isArray(value) ? value.length > 0 : Boolean(value);

/**
 * Versión de un destino o paquete en el idioma pedido. En inglés usa los textos de
 * `en` y, para lo que falte, el texto en español.
 */
export const localizeContentPage = (page: ContentPage, locale: Locale): ContentPage => {
  if (locale === "es") return { ...page, translated: true };
  const en = page.en ?? {};
  const pick = <K extends keyof ContentTranslation>(key: K) =>
    (filled(en[key]) ? en[key] : page[key]) as ContentPage[K];
  const title = pick("title");

  return {
    ...page,
    title,
    shortTitle: filled(en.shortTitle) ? en.shortTitle : filled(en.title) ? en.title : page.shortTitle,
    metaTitle: `${title} | ${siteConfig.name}`,
    description: pick("description"),
    imageAlt: pick("imageAlt"),
    eyebrow: filled(en.eyebrow) ? en.eyebrow : page.type === "package" ? "Travel deal" : "Destination",
    location: pick("location"),
    duration: pick("duration"),
    price: pick("price"),
    highlights: pick("highlights"),
    sections: pick("sections"),
    faq: pick("faq"),
    whatsappMessage: filled(en.whatsappMessage)
      ? en.whatsappMessage
      : `Hi Garcia Travel, I'm interested in "${title}". Could you send me more information?`,
    // Traducida solo si tiene al menos el título y el resumen en inglés.
    translated: filled(en.title) && filled(en.description),
  };
};

export const destinations: ContentPage[] = [
  {
    slug: "punta-cana",
    type: "destination",
    title: "Viajes a Punta Cana desde Fantino",
    shortTitle: "Punta Cana",
    metaTitle: "Viajes a Punta Cana desde Fantino | Garcia Travel Fantino",
    description:
      "Cotiza paquetes a Punta Cana desde Fantino con hoteles todo incluido, vuelos, traslados y asesoría personalizada de Garcia Travel Fantino.",
    heroImage:
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2068&auto=format&fit=crop",
    imageAlt: "Playa tropical de Punta Cana con arena blanca y agua cristalina",
    eyebrow: "Destino todo incluido",
    location: "Punta Cana, República Dominicana",
    highlights: [
      "Resorts todo incluido",
      "Playas de arena blanca",
      "Opciones para parejas y familias",
      "Asesoría desde Fantino",
    ],
    sections: [
      {
        title: "Paquetes diseñados para descansar",
        body: "Punta Cana es una de las mejores opciones para quienes buscan playa, comodidad y hoteles con servicio todo incluido. En Garcia Travel Fantino te ayudamos a comparar resorts, fechas, vuelos y condiciones para elegir una opción que se ajuste a tu presupuesto.",
      },
      {
        title: "Qué podemos coordinar",
        body: "Podemos orientarte con alojamiento, traslados, excursiones, seguros de viaje y servicios adicionales para que tu experiencia sea clara desde el primer contacto.",
      },
    ],
    faq: [
      {
        question: "¿Puedo cotizar Punta Cana por WhatsApp?",
        answer:
          "Sí. Puedes enviar tu fecha estimada, cantidad de personas y tipo de habitación para recibir asistencia personalizada.",
      },
      {
        question: "¿Hay opciones para familias?",
        answer:
          "Sí. Podemos buscar resorts familiares con actividades para niños, piscinas, restaurantes y entretenimiento.",
      },
    ],
    whatsappMessage:
      "Hola Garcia Travel, quiero cotizar un viaje a Punta Cana desde Fantino. Me gustaría recibir opciones de hoteles todo incluido, vuelos, traslados y disponibilidad.",
    en: {
      title: "Punta Cana Vacation Packages",
      shortTitle: "Punta Cana",
      description:
        "Get a quote for Punta Cana vacation packages with all-inclusive resorts, flights, airport transfers and personal advice from Garcia Travel Fantino, a travel agency in the Dominican Republic.",
      imageAlt: "Tropical beach in Punta Cana with white sand and crystal-clear water",
      eyebrow: "All-inclusive destination",
      location: "Punta Cana, Dominican Republic",
      highlights: [
        "All-inclusive resorts",
        "White-sand beaches",
        "Options for couples and families",
        "Local advice from a Dominican agency",
      ],
      sections: [
        {
          title: "Packages designed for relaxing",
          body: "Punta Cana is one of the best choices for travelers looking for beaches, comfort and all-inclusive hotels. At Garcia Travel Fantino we help you compare resorts, dates, flights and conditions so you can choose the option that fits your budget.",
        },
        {
          title: "What we can arrange",
          body: "We can help you with accommodation, airport transfers, excursions, travel insurance and extra services, so everything is clear from the very first message.",
        },
      ],
      faq: [
        {
          question: "Can I get a Punta Cana quote on WhatsApp?",
          answer:
            "Yes. Send us your approximate dates, number of travelers and room type and we will send you personalized options.",
        },
        {
          question: "Are there options for families?",
          answer:
            "Yes. We can find family-friendly resorts with kids' clubs, pools, restaurants and entertainment.",
        },
      ],
      whatsappMessage:
        "Hi Garcia Travel, I'd like a quote for a trip to Punta Cana. Please send me options for all-inclusive hotels, flights, transfers and availability.",
    },
  },
  {
    slug: "bayahibe",
    type: "destination",
    title: "Viajes a Bayahibe desde Fantino",
    shortTitle: "Bayahibe",
    metaTitle: "Viajes a Bayahibe desde Fantino | Garcia Travel Fantino",
    description:
      "Reserva paquetes a Bayahibe desde Fantino con asesoría para hoteles, excursiones, traslados y experiencias de playa en República Dominicana.",
    heroImage:
      "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Costa de Bayahibe con mar azul y ambiente tropical",
    eyebrow: "Destino de playa",
    location: "Bayahibe, República Dominicana",
    highlights: [
      "Aguas cristalinas",
      "Excursiones a Isla Saona",
      "Ambiente tranquilo",
      "Hoteles para parejas y familias",
    ],
    sections: [
      {
        title: "Un destino tranquilo y natural",
        body: "Bayahibe es ideal para quienes quieren una experiencia de playa con aguas cristalinas, buen ambiente y acceso a excursiones memorables como Isla Saona.",
      },
      {
        title: "Planificación con soporte local",
        body: "Desde Fantino te ayudamos a organizar fecha, hospedaje, traslados y recomendaciones para que tengas claridad antes de reservar.",
      },
    ],
    faq: [
      {
        question: "¿Bayahibe es buena opción para viajar en pareja?",
        answer:
          "Sí. Es un destino muy recomendado para parejas por su ambiente tranquilo, playas y excursiones.",
      },
      {
        question: "¿Se puede incluir excursión a Isla Saona?",
        answer:
          "Sí. Podemos orientarte con paquetes o excursiones disponibles según fecha y cupos.",
      },
    ],
    whatsappMessage:
      "Hola Garcia Travel, quiero cotizar un viaje a Bayahibe desde Fantino. Me interesa conocer hoteles, traslados, excursiones y disponibilidad.",
    en: {
      title: "Bayahibe Vacation Packages",
      shortTitle: "Bayahibe",
      description:
        "Book Bayahibe vacation packages with help choosing hotels, excursions to Saona Island, transfers and beach experiences in the Dominican Republic.",
      imageAlt: "Bayahibe coastline with blue sea and a tropical atmosphere",
      eyebrow: "Beach destination",
      location: "Bayahibe, Dominican Republic",
      highlights: [
        "Crystal-clear water",
        "Excursions to Saona Island",
        "Quiet, laid-back atmosphere",
        "Hotels for couples and families",
      ],
      sections: [
        {
          title: "A quiet, natural destination",
          body: "Bayahibe is ideal if you want a beach getaway with crystal-clear water, a relaxed atmosphere and easy access to memorable excursions such as Saona Island.",
        },
        {
          title: "Planning with local support",
          body: "From our office in the Dominican Republic we help you plan your dates, accommodation, transfers and activities, so you know exactly what you are getting before you book.",
        },
      ],
      faq: [
        {
          question: "Is Bayahibe a good choice for couples?",
          answer:
            "Yes. It is a favorite for couples thanks to its calm atmosphere, beaches and excursions.",
        },
        {
          question: "Can you include an excursion to Saona Island?",
          answer:
            "Yes. We can recommend packages or excursions depending on your dates and availability.",
        },
      ],
      whatsappMessage:
        "Hi Garcia Travel, I'd like a quote for a trip to Bayahibe. I'm interested in hotels, transfers, excursions and availability.",
    },
  },
  {
    slug: "samana",
    type: "destination",
    title: "Viajes a Samaná desde Fantino",
    shortTitle: "Samaná",
    metaTitle: "Viajes a Samaná desde Fantino | Garcia Travel Fantino",
    description:
      "Cotiza viajes a Samaná desde Fantino con opciones de playa, naturaleza, excursiones y asistencia personalizada de Garcia Travel Fantino.",
    heroImage:
      "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Paisaje natural de Samaná en República Dominicana",
    eyebrow: "Naturaleza y playa",
    location: "Samaná, República Dominicana",
    highlights: [
      "Playas y naturaleza",
      "Excursiones memorables",
      "Temporada de ballenas",
      "Opciones para escapadas",
    ],
    sections: [
      {
        title: "Naturaleza dominicana en su mejor versión",
        body: "Samaná combina playas, montañas, excursiones y experiencias naturales. Es una buena alternativa para viajeros que quieren algo diferente a un resort tradicional.",
      },
      {
        title: "Asesoría para elegir la mejor fecha",
        body: "Te ayudamos a revisar temporada, disponibilidad, alojamiento y actividades para planificar un viaje con buena relación entre experiencia y presupuesto.",
      },
    ],
    faq: [
      {
        question: "¿Cuándo es buena temporada para visitar Samaná?",
        answer:
          "Depende del tipo de experiencia que busques. Podemos orientarte según playa, excursiones o temporada de ballenas.",
      },
      {
        question: "¿Garcia Travel Fantino ayuda con excursiones?",
        answer:
          "Sí. Podemos ayudarte a revisar opciones disponibles para complementar tu viaje.",
      },
    ],
    whatsappMessage:
      "Hola Garcia Travel, quiero cotizar un viaje a Samaná desde Fantino. Me gustaría recibir opciones de hoteles, excursiones y fechas disponibles.",
    en: {
      title: "Samaná Vacation Packages",
      shortTitle: "Samaná",
      description:
        "Get a quote for a trip to Samaná with beaches, nature, whale watching season, excursions and personal assistance from Garcia Travel Fantino.",
      imageAlt: "Natural landscape of Samaná in the Dominican Republic",
      eyebrow: "Nature and beaches",
      location: "Samaná, Dominican Republic",
      highlights: [
        "Beaches and nature",
        "Memorable excursions",
        "Humpback whale season",
        "Great for short getaways",
      ],
      sections: [
        {
          title: "The Dominican Republic's natural side",
          body: "Samaná combines beaches, mountains, excursions and nature experiences. It is a great alternative for travelers who want something different from a traditional resort.",
        },
        {
          title: "Help choosing the best dates",
          body: "We help you check the season, availability, accommodation and activities so you can plan a trip that balances experience and budget.",
        },
      ],
      faq: [
        {
          question: "When is the best time to visit Samaná?",
          answer:
            "It depends on the experience you are looking for. We can advise you on beaches, excursions or the humpback whale season.",
        },
        {
          question: "Does Garcia Travel Fantino help with excursions?",
          answer: "Yes. We can help you choose the available options to complete your trip.",
        },
      ],
      whatsappMessage:
        "Hi Garcia Travel, I'd like a quote for a trip to Samaná. Please send me options for hotels, excursions and available dates.",
    },
  },
];

export const packages: ContentPage[] = [
  {
    slug: "feria-de-las-flores-medellin-2026",
    type: "package",
    title: "Feria de las Flores en Medellín 2026",
    shortTitle: "Feria de las Flores",
    metaTitle: "Feria de las Flores Medellín 2026 | Garcia Travel Fantino",
    description:
      "Asegura tu cupo para la Feria de las Flores en Medellín 2026 con Garcia Travel Fantino. Viaje del 7 al 11 de agosto con boleto aéreo, hotel, traslados, excursiones y seguro.",
    heroImage: siteConfig.promoImagePath,
    imageAlt: "Promoción Feria de las Flores Medellín 2026 de Garcia Travel Fantino",
    eyebrow: "Promoción destacada",
    location: "Medellín, Colombia",
    duration: "07 al 11 de agosto 2026",
    price: "USD 850 p/p en DBL-TPL",
    validUntil: "2026-08-11",
    featured: true,
    promoImage: siteConfig.promoImagePath,
    highlights: [
      "Boleto aéreo con equipaje en bodega",
      "Hotel de lujo en El Poblado",
      "Traslados incluidos",
      "2 excursiones principales",
      "Experiencia en Yate Majestic",
      "Seguro de viajes",
    ],
    sections: [
      {
        title: "Vive la fiesta más colorida de Colombia",
        body: "La Feria de las Flores es la celebración por excelencia de Medellín. Un espectáculo lleno de tradición, música, cultura y los icónicos silleteros que llenan la ciudad de vida y alegría.",
      },
      {
        title: "Una experiencia completa",
        body: "El paquete está pensado para que disfrutes Medellín con alojamiento, traslados, excursiones principales, experiencia en yate y seguro de viajes. Es una oportunidad ideal para celebrar y conectar con la esencia de Colombia.",
      },
    ],
    faq: [
      {
        question: "¿Qué fecha tiene el viaje a Medellín?",
        answer:
          "El viaje está programado del 7 al 11 de agosto de 2026.",
      },
      {
        question: "¿Cómo puedo asegurar mi cupo?",
        answer:
          "Puedes escribir por WhatsApp para confirmar disponibilidad, condiciones de pago y requisitos de reserva.",
      },
    ],
    whatsappMessage:
      "Hola Garcia Travel, quiero asegurar mi cupo para la Feria de las Flores en Medellín 2026 del 07 al 11 de agosto. Me interesa el paquete de USD 850 p/p en DBL-TPL. ¿Podrían confirmarme disponibilidad y forma de pago?",
    en: {
      title: "Medellín Flower Festival 2026",
      shortTitle: "Flower Festival",
      description:
        "Book your spot for the 2026 Flower Festival in Medellín with Garcia Travel Fantino. Trip from August 7 to 11 with flights, hotel, transfers, excursions and insurance.",
      imageAlt: "Garcia Travel Fantino's Medellín Flower Festival 2026 deal",
      eyebrow: "Featured deal",
      location: "Medellín, Colombia",
      duration: "August 7 to 11, 2026",
      price: "USD 850 per person (double or triple room)",
      highlights: [
        "Flights with checked baggage",
        "Luxury hotel in El Poblado",
        "Transfers included",
        "2 main excursions",
        "Majestic yacht experience",
        "Travel insurance",
      ],
      sections: [
        {
          title: "Enjoy Colombia's most colorful festival",
          body: "The Flower Festival is Medellín's signature celebration: tradition, music, culture and the iconic silleteros filling the city with life and joy.",
        },
        {
          title: "A complete experience",
          body: "The package includes accommodation, transfers, the main excursions, a yacht experience and travel insurance, so you can simply enjoy Medellín.",
        },
      ],
      faq: [
        {
          question: "When is the Medellín trip?",
          answer: "The trip is scheduled from August 7 to 11, 2026.",
        },
        {
          question: "How do I book my spot?",
          answer: "Message us on WhatsApp to confirm availability, payment options and booking requirements.",
        },
      ],
      whatsappMessage:
        "Hi Garcia Travel, I'd like to book a spot for the 2026 Medellín Flower Festival (August 7 to 11), USD 850 per person in a double or triple room. Could you confirm availability and payment options?",
    },
  },
];

export const contentPages = [...destinations, ...packages];

// Las páginas se regeneran solas, así que una promoción vencida
// desaparece de la portada al día siguiente de su fecha.
export const isExpired = (page: ContentPage, now = new Date()) =>
  page.validUntil ? new Date(`${page.validUntil}T23:59:59-04:00`) < now : false;

export const resolveContentImageUrl = (image: string) =>
  image.startsWith("http://") || image.startsWith("https://")
    ? image
    : getSiteUrl(image);

export const getDestinationBySlug = (slug: string) =>
  destinations.find((destination) => destination.slug === slug);

export const getPackageBySlug = (slug: string) =>
  packages.find((travelPackage) => travelPackage.slug === slug);
