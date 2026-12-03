import { siteConfig } from "@/lib/site";

export type LegalSection = { title: string; body: string[] };

/** Fecha (AAAA-MM-DD) de la última revisión de las páginas legales. */
export const LEGAL_UPDATED_AT = "2026-12-03";
export const LEGAL_UPDATED_LABEL = "3 de diciembre de 2026";

export const privacySections: LegalSection[] = [
  {
    title: "Quiénes somos",
    body: [
      `${siteConfig.legalName} es una agencia de viajes ubicada en ${siteConfig.address.locality}, provincia ${siteConfig.address.region}, República Dominicana. Para cualquier consulta sobre tus datos puedes escribirnos a ${siteConfig.email} o llamarnos al ${siteConfig.phone}.`,
    ],
  },
  {
    title: "Qué datos recopilamos",
    body: [
      "Cuando nos escribes desde el formulario de contacto, el buscador de viajes o los botones de WhatsApp, recibimos los datos que tú mismo nos envías: nombre, teléfono, correo electrónico, fechas y destino de interés, cantidad de personas y el mensaje que redactes.",
      "Para cotizar o reservar un viaje podemos pedirte además datos de los viajeros, como nombres completos, fechas de nacimiento y documentos de identidad o pasaporte, solo en la medida en que el proveedor del servicio lo exija.",
    ],
  },
  {
    title: "Para qué los usamos",
    body: [
      "Usamos tus datos para responder tus consultas, preparar cotizaciones, gestionar reservas con aerolíneas, hoteles y demás proveedores, y darte asistencia antes y durante el viaje.",
      "Si nos das permiso, también podemos enviarte promociones. Puedes pedir que dejemos de hacerlo en cualquier momento.",
    ],
  },
  {
    title: "Con quién los compartimos",
    body: [
      "Solo compartimos tus datos con los proveedores necesarios para prestar el servicio que solicitas (aerolíneas, hoteles, operadores de excursiones, aseguradoras de viaje) o cuando la ley lo exija. No vendemos tus datos a terceros.",
      "Las conversaciones por WhatsApp se rigen además por la política de privacidad de WhatsApp (Meta).",
    ],
  },
  {
    title: "Estadísticas de visitas y cookies",
    body: [
      "Para saber cuántas personas visitan la web, de dónde llegan y qué páginas o botones usan (por ejemplo, el botón de WhatsApp o el formulario de contacto), podemos usar Google Analytics (Google) y el píxel de Meta (Facebook e Instagram). Estas herramientas usan cookies y registran datos técnicos como el tipo de dispositivo y navegador, la ubicación aproximada y las páginas vistas. No les enviamos tu nombre, teléfono, correo ni el texto de tus mensajes.",
      "Usamos esa información de forma agregada para mejorar la web y medir nuestras campañas en redes sociales. Puedes borrar o bloquear las cookies desde la configuración de tu navegador, o instalar el complemento oficial de Google para desactivar Analytics (tools.google.com/dlpage/gaoptout). Google y Meta tratan esos datos según sus propias políticas de privacidad.",
      "También guardamos una pequeña cookie con el idioma que eliges (español o inglés) para mostrarte la web en ese idioma.",
    ],
  },
  {
    title: "Enlaces de afiliados",
    body: [
      "Algunos enlaces de esta web pueden llevar a sitios de reservas de terceros con los que tenemos acuerdos de afiliación. Si reservas a través de ellos, podemos recibir una comisión sin costo adicional para ti. Esos sitios tienen sus propias políticas de privacidad.",
    ],
  },
  {
    title: "Cuánto tiempo los guardamos",
    body: [
      "Conservamos tus datos mientras sean necesarios para atender tu solicitud o reserva y durante los plazos que exijan las obligaciones legales, fiscales o contables aplicables.",
    ],
  },
  {
    title: "Tus derechos",
    body: [
      "De acuerdo con la Ley 172-13 sobre protección de datos de carácter personal de la República Dominicana, puedes solicitar acceso, rectificación, actualización o eliminación de tus datos escribiendo a " +
        `${siteConfig.email}. Te responderemos en un plazo razonable.`,
    ],
  },
  {
    title: "Cambios en esta política",
    body: [
      "Podemos actualizar esta política. La fecha de la última actualización aparece al inicio de esta página.",
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    title: "Sobre esta web",
    body: [
      `Esta web pertenece a ${siteConfig.legalName}, agencia de viajes en ${siteConfig.address.locality}, República Dominicana. Su objetivo es informar sobre destinos, paquetes y servicios, y facilitar el contacto con nuestros asesores.`,
    ],
  },
  {
    title: "Precios y disponibilidad",
    body: [
      "Los precios, fechas y condiciones publicados son informativos y pueden cambiar sin previo aviso según la disponibilidad de aerolíneas, hoteles y demás proveedores. Una reserva solo queda confirmada cuando la agencia la confirma por escrito y se cumplen las condiciones de pago acordadas.",
      "Salvo que se indique lo contrario, los precios se expresan por persona y en la moneda indicada en cada oferta.",
    ],
  },
  {
    title: "Pagos, cambios y cancelaciones",
    body: [
      "Las formas de pago, los plazos y las políticas de cambio o cancelación dependen de cada proveedor y se informan antes de confirmar la reserva. Algunas tarifas no son reembolsables.",
      "Los cargos que cobren los proveedores por cambios o cancelaciones se trasladan al cliente.",
    ],
  },
  {
    title: "Documentación de viaje",
    body: [
      "Cada viajero es responsable de contar con pasaporte vigente, visas, permisos, vacunas y cualquier otro requisito del destino y de los países de tránsito. La agencia puede orientarte, pero no garantiza la aprobación de visas ni permisos.",
    ],
  },
  {
    title: "Responsabilidad",
    body: [
      "La agencia actúa como intermediaria entre el cliente y los proveedores de los servicios (aerolíneas, hoteles, operadores, aseguradoras). Cada proveedor es responsable de la prestación de su servicio conforme a sus propias condiciones.",
      "Recomendamos contratar un seguro de viaje que cubra asistencia médica, cancelaciones y equipaje.",
    ],
  },
  {
    title: "Enlaces de terceros",
    body: [
      "Esta web puede incluir enlaces a sitios de terceros, incluidos sitios de reservas con los que tenemos acuerdos de afiliación. Las reservas hechas directamente en esos sitios se rigen por sus propios términos.",
    ],
  },
  {
    title: "Contacto",
    body: [
      `Para cualquier duda sobre estos términos escríbenos a ${siteConfig.email} o llámanos al ${siteConfig.phone}.`,
    ],
  },
];

/** Versión en inglés de las páginas legales (/en/privacy y /en/terms). */
export const LEGAL_UPDATED_LABEL_EN = "December 3, 2026";

export const privacySectionsEn: LegalSection[] = [
  {
    title: "Who we are",
    body: [
      `${siteConfig.legalName} is a travel agency based in ${siteConfig.address.locality}, ${siteConfig.address.region} province, Dominican Republic. For any question about your data, email us at ${siteConfig.email} or call ${siteConfig.phone}.`,
    ],
  },
  {
    title: "What data we collect",
    body: [
      "When you contact us through the contact form, the trip search box or the WhatsApp buttons, we receive the information you send us: name, phone number, email, travel dates and destination, number of travelers and your message.",
      "To quote or book a trip we may also ask for travelers' details, such as full names, dates of birth and ID or passport information, only as required by the service provider.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your data to answer your questions, prepare quotes, manage bookings with airlines, hotels and other providers, and assist you before and during your trip.",
      "With your permission, we may also send you travel deals. You can ask us to stop at any time.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "We only share your data with the providers needed to deliver the service you request (airlines, hotels, tour operators, travel insurers) or when required by law. We never sell your data.",
      "WhatsApp conversations are also subject to WhatsApp's (Meta's) privacy policy.",
    ],
  },
  {
    title: "Analytics and cookies",
    body: [
      "To know how many people visit the website, where they come from and which pages or buttons they use (for example, the WhatsApp button or the contact form), we may use Google Analytics (Google) and the Meta pixel (Facebook and Instagram). These tools use cookies and record technical data such as device and browser type, approximate location and pages viewed. We do not send them your name, phone number, email or the content of your messages.",
      "We use this information in aggregate to improve the website and measure our social media campaigns. You can delete or block cookies in your browser settings, or install Google's official opt-out add-on (tools.google.com/dlpage/gaoptout). Google and Meta process this data under their own privacy policies.",
      "We also store a small cookie with the language you choose (Spanish or English) so we can show you the website in that language.",
    ],
  },
  {
    title: "Affiliate links",
    body: [
      "Some links on this website may take you to third-party booking sites we have affiliate agreements with. If you book through them, we may earn a commission at no extra cost to you. Those sites have their own privacy policies.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep your data for as long as needed to handle your request or booking, and for the periods required by applicable legal, tax or accounting obligations.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Under Dominican Republic Law 172-13 on the protection of personal data, you can request access to, correction, update or deletion of your data by writing to " +
        `${siteConfig.email}. We will reply within a reasonable time.`,
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "We may update this policy. The date of the last update is shown at the top of this page. If there is any difference between this English version and the Spanish original, the Spanish version prevails.",
    ],
  },
];

export const termsSectionsEn: LegalSection[] = [
  {
    title: "About this website",
    body: [
      `This website belongs to ${siteConfig.legalName}, a travel agency in ${siteConfig.address.locality}, Dominican Republic. Its purpose is to provide information about destinations, packages and services, and to make it easy to contact our travel advisors.`,
    ],
  },
  {
    title: "Prices and availability",
    body: [
      "Prices, dates and conditions shown are for information only and may change without notice depending on the availability of airlines, hotels and other providers. A booking is only confirmed once the agency confirms it in writing and the agreed payment terms are met.",
      "Unless stated otherwise, prices are per person and in the currency shown in each offer.",
    ],
  },
  {
    title: "Payments, changes and cancellations",
    body: [
      "Payment methods, deadlines and change or cancellation policies depend on each provider and are explained before the booking is confirmed. Some fares are non-refundable.",
      "Any fees charged by providers for changes or cancellations are passed on to the client.",
    ],
  },
  {
    title: "Travel documents",
    body: [
      "Each traveler is responsible for having a valid passport, visas, permits, vaccinations and any other requirement of the destination and transit countries. The agency can guide you, but cannot guarantee that visas or permits will be approved.",
    ],
  },
  {
    title: "Liability",
    body: [
      "The agency acts as an intermediary between the client and the service providers (airlines, hotels, operators, insurers). Each provider is responsible for delivering its service under its own terms.",
      "We recommend buying travel insurance that covers medical assistance, cancellations and baggage.",
    ],
  },
  {
    title: "Third-party links",
    body: [
      "This website may include links to third-party sites, including booking sites we have affiliate agreements with. Bookings made directly on those sites are governed by their own terms.",
    ],
  },
  {
    title: "Contact",
    body: [
      `If you have any questions about these terms, email us at ${siteConfig.email} or call ${siteConfig.phone}. If there is any difference between this English version and the Spanish original, the Spanish version prevails.`,
    ],
  },
];
