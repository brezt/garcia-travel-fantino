/** Textos de "Nosotros", compartidos entre la web, la versión Markdown y llms.txt. */
export const aboutIntro =
  "En Garcia Travel Fantino, no solo vendemos boletos o reservamos hoteles. Nos dedicamos a diseñar experiencias a medida, conectando cada servicio con asesoría directa para que tú no debas preocuparte por nada.";

export const mission =
  "Ofrecer un servicio único, confiable y honesto, con la más alta calidad a todos nuestros clientes, diseñando planes de viajes y estadías mediante un personal debidamente capacitado, logrando superar las expectativas de todos los usuarios.";

export const vision =
  "Ser una agencia de viajes reconocida a nivel nacional e internacional por la confianza y seguridad que ofrecemos, presentando los mejores servicios y asegurando una calidad turística única para obtener la mayor satisfacción de nuestros usuarios.";

export const values = ["Servicio", "Compromiso", "Ética", "Innovación", "Honestidad", "Calidad", "Confiabilidad"];

export const services = [
  "Vuelos nacionales e internacionales",
  "Hoteles y resorts todo incluido",
  "Paquetes turísticos",
  "Excursiones",
  "Cruceros",
  "Traslados",
  "Seguros de viaje",
];

/** Los mismos textos en inglés para /en. */
export const aboutEn = {
  intro:
    "At Garcia Travel Fantino we don't just sell tickets or book hotels. We design tailor-made trips and give you direct, personal advice at every step, so you don't have to worry about a thing.",
  mission:
    "To offer a unique, reliable and honest service of the highest quality to all our clients, designing travel and stay plans with a well-trained team and exceeding the expectations of every traveler.",
  vision:
    "To be a travel agency recognized nationally and internationally for the trust and security we offer, providing the best services and a unique tourism experience that leaves our clients fully satisfied.",
  values: ["Service", "Commitment", "Ethics", "Innovation", "Honesty", "Quality", "Reliability"],
  services: [
    "Domestic and international flights",
    "Hotels and all-inclusive resorts",
    "Vacation packages",
    "Excursions",
    "Cruises",
    "Airport transfers",
    "Travel insurance",
  ],
};

export const aboutCopy = {
  es: { intro: aboutIntro, mission, vision, values, services },
  en: aboutEn,
} as const;
