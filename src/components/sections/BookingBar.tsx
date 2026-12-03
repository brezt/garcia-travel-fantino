"use client";

import React, { useState } from "react";
import { BedDouble, Calendar, MapPin, Plane, Search, Users } from "lucide-react";
import { openWhatsApp } from "@/lib/whatsapp";
import { buildBookingSearchUrl, isBookingEnabled } from "@/lib/booking";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/config";

const packageDestinationsEs = [
  "Punta Cana",
  "Samaná",
  "Bayahibe",
  "Puerto Plata",
  "Santo Domingo",
  "La Romana",
  "Jarabacoa",
  "Constanza",
  "Crucero",
  "Europa",
  "Estados Unidos",
  "Viaje internacional",
];

const packageDestinationsEn = [
  "Punta Cana",
  "Samaná",
  "Bayahibe",
  "Puerto Plata",
  "Santo Domingo",
  "La Romana",
  "Jarabacoa",
  "Constanza",
  "Cruise",
  "Europe",
  "United States",
  "International trip",
];

const hotelSuggestionsEs = [
  "Punta Cana",
  "Bávaro",
  "Samaná",
  "Las Terrenas",
  "Bayahibe",
  "Puerto Plata",
  "Sosúa",
  "Santo Domingo",
  "La Romana",
  "Jarabacoa",
  "Constanza",
  "Santiago de los Caballeros",
  "Miami",
  "Nueva York",
  "Orlando",
  "Madrid",
  "Medellín",
  "Cancún",
];

const hotelSuggestionsEn = hotelSuggestionsEs.map((item) => (item === "Nueva York" ? "New York" : item));

const travelerOptionsEs = [
  "1 Habitación, 2 Adultos",
  "1 Habitación, 1 Adulto",
  "2 Habitaciones, 4 Adultos",
  "Familiar (3+)",
  "Grupo",
];

const travelerOptionsEn = [
  "1 Room, 2 Adults",
  "1 Room, 1 Adult",
  "2 Rooms, 4 Adults",
  "Family (3+)",
  "Group",
];

const es = {
  packageDestinations: packageDestinationsEs,
  hotelSuggestions: hotelSuggestionsEs,
  travelerOptions: travelerOptionsEs,
  dateLocale: "es-DO",
  toBeDefined: "Por definir",
  messageIntro: "Solicitud de cotización desde la web de Garcia Travel:",
  destination: "Destino",
  departure: "Fecha de ida",
  return: "Fecha de regreso",
  people: "Personas",
  messageOutro: "Quedo atento/a para recibir soporte y disponibilidad.",
  errorDestination: "Escribe una ciudad o zona para buscar hoteles.",
  errorDates: "La fecha de salida tiene que ser posterior a la de entrada.",
  tabPackage: "Paquete o vuelo + hotel",
  tabPackageShort: "Paquete",
  tabHotel: "Solo hotel",
  tablistAria: "Tipo de búsqueda",
  selectDestination: "Selecciona un destino",
  departureShort: "Ida",
  returnShort: "Regreso",
  quoteWhatsApp: "Cotizar por WhatsApp",
  cityOrArea: "Ciudad o zona",
  cityPlaceholder: "Ej.: Punta Cana",
  checkin: "Entrada",
  checkout: "Salida",
  adults: "Adultos",
  children: "Niños",
  rooms: "Hab.",
  searchBooking: "Buscar hoteles en Booking.com",
  searchHotels: "Buscar hoteles",
  bookingNote:
    "Los resultados se abren en Booking.com. Garcia Travel puede recibir una comisión por las reservas, sin costo extra para ti.",
  fullPackage: "¿Vuelo, traslados o excursiones? Cotiza el paquete completo",
};

const copy: Record<Locale, typeof es> = {
  es,
  en: {
    packageDestinations: packageDestinationsEn,
    hotelSuggestions: hotelSuggestionsEn,
    travelerOptions: travelerOptionsEn,
    dateLocale: "en-US",
    toBeDefined: "Flexible",
    messageIntro: "Quote request from the Garcia Travel website (English version):",
    destination: "Destination",
    departure: "Departure date",
    return: "Return date",
    people: "Travelers",
    messageOutro: "Looking forward to your options and availability.",
    errorDestination: "Enter a city or area to search for hotels.",
    errorDates: "The check-out date must be after the check-in date.",
    tabPackage: "Package or flight + hotel",
    tabPackageShort: "Package",
    tabHotel: "Hotel only",
    tablistAria: "Search type",
    selectDestination: "Choose a destination",
    departureShort: "Depart",
    returnShort: "Return",
    quoteWhatsApp: "Get a quote on WhatsApp",
    cityOrArea: "City or area",
    cityPlaceholder: "E.g.: Punta Cana",
    checkin: "Check-in",
    checkout: "Check-out",
    adults: "Adults",
    children: "Children",
    rooms: "Rooms",
    searchBooking: "Search hotels on Booking.com",
    searchHotels: "Search hotels",
    bookingNote:
      "Results open on Booking.com. Garcia Travel may earn a commission on bookings, at no extra cost to you.",
    fullPackage: "Need flights, transfers or excursions? Get a quote for the full package",
  },
};

type Mode = "paquete" | "hotel";

const fieldClass = "w-full text-sm font-medium text-brand-navy bg-transparent outline-none cursor-pointer";
const labelClass = "text-[10px] uppercase font-bold text-brand-navy/50 tracking-wider";
const cellClass =
  "flex-1 w-full min-w-0 flex items-center gap-3 px-4 py-2 border-b md:border-b-0 md:border-r border-brand-slate";

const formatDate = (value: string, t: typeof es) => {
  if (!value) return t.toBeDefined;

  return new Intl.DateTimeFormat(t.dateLocale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
};

const todayIso = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
};

const BookingBar = ({ locale = "es" }: { locale?: Locale }) => {
  const t = copy[locale];
  const { packageDestinations, hotelSuggestions, travelerOptions } = t;
  const [mode, setMode] = useState<Mode>("paquete");

  // Paquete o vuelo + hotel (WhatsApp)
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travelers, setTravelers] = useState(travelerOptions[0]);

  // Solo hotel (Booking.com)
  const [hotelDestination, setHotelDestination] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [hotelError, setHotelError] = useState("");

  const handlePackageSearch = (event: React.FormEvent) => {
    event.preventDefault();

    const message = [
      t.messageIntro,
      `${t.destination}: ${destination || t.toBeDefined}`,
      `${t.departure}: ${formatDate(departureDate, t)}`,
      `${t.return}: ${formatDate(returnDate, t)}`,
      `${t.people}: ${travelers}`,
      "",
      t.messageOutro,
    ].join("\n");

    openWhatsApp(message, "buscador");
  };

  const handleHotelSearch = (event: React.FormEvent) => {
    event.preventDefault();

    if (!hotelDestination.trim()) {
      setHotelError(t.errorDestination);
      return;
    }
    if (checkin && checkout && checkout <= checkin) {
      setHotelError(t.errorDates);
      return;
    }
    setHotelError("");

    const url = buildBookingSearchUrl({
      destination: hotelDestination.trim(),
      checkin,
      checkout,
      adults,
      children,
      rooms,
      lang: locale,
    });

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const tabs: { id: Mode; label: string; shortLabel: string; Icon: typeof Plane }[] = [
    { id: "paquete", label: t.tabPackage, shortLabel: t.tabPackageShort, Icon: Plane },
    { id: "hotel", label: t.tabHotel, shortLabel: t.tabHotel, Icon: BedDouble },
  ];

  return (
    <section className="relative z-30 -mt-16 px-6 max-w-6xl mx-auto">
      {isBookingEnabled ? (
        <div role="tablist" aria-label={t.tablistAria} className="flex gap-2 mb-2">
          {tabs.map(({ id, label, shortLabel, Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={mode === id}
              aria-controls={`panel-${id}`}
              onClick={() => setMode(id)}
              className={cn(
                "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider shadow-md transition-colors",
                mode === id
                  ? "bg-brand-teal text-white"
                  : "bg-white/90 text-brand-navy hover:bg-white backdrop-blur-md"
              )}
            >
              <Icon size={16} />
              <span className="sm:hidden">{shortLabel}</span>
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      ) : null}

      {mode === "paquete" || !isBookingEnabled ? (
        <form
          id="panel-paquete"
          role={isBookingEnabled ? "tabpanel" : undefined}
          aria-labelledby={isBookingEnabled ? "tab-paquete" : undefined}
          onSubmit={handlePackageSearch}
          className="bg-white rounded-2xl shadow-xl p-4 md:p-2 flex flex-col md:flex-row items-center gap-4 border border-brand-slate"
        >
          <div className={cellClass}>
            <MapPin className="text-brand-teal shrink-0" size={20} />
            <label className="flex flex-col w-full">
              <span className={labelClass}>{t.destination}</span>
              <select
                id="paquete-destino"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                className={fieldClass}
              >
                <option value="">{t.selectDestination}</option>
                {packageDestinations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className={cellClass}>
            <Calendar className="text-brand-teal shrink-0" size={20} />
            <label className="flex flex-col w-full">
              <span className={labelClass}>{t.departureShort}</span>
              <input
                id="paquete-ida"
                type="date"
                min={todayIso()}
                suppressHydrationWarning
                value={departureDate}
                onChange={(event) => setDepartureDate(event.target.value)}
                className={fieldClass}
              />
            </label>
          </div>

          <div className={cellClass}>
            <Calendar className="text-brand-teal shrink-0" size={20} />
            <label className="flex flex-col w-full">
              <span className={labelClass}>{t.returnShort}</span>
              <input
                id="paquete-regreso"
                type="date"
                min={departureDate || todayIso()}
                suppressHydrationWarning
                value={returnDate}
                onChange={(event) => setReturnDate(event.target.value)}
                className={fieldClass}
              />
            </label>
          </div>

          <div className={cn(cellClass, "md:border-r-0 border-b-0")}>
            <Users className="text-brand-teal shrink-0" size={20} />
            <label className="flex flex-col w-full">
              <span className={labelClass}>{t.people}</span>
              <select
                id="paquete-personas"
                value={travelers}
                onChange={(event) => setTravelers(event.target.value)}
                className={fieldClass}
              >
                {travelerOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button
            type="submit"
            aria-label={t.quoteWhatsApp}
            title={t.quoteWhatsApp}
            className="w-full md:w-auto mt-2 md:mt-0 bg-brand-teal text-white p-4 rounded-xl hover:bg-brand-teal/90 transition-colors flex items-center justify-center gap-2"
          >
            <Search size={24} />
            <span className="md:hidden text-sm font-bold uppercase tracking-wider">{t.quoteWhatsApp}</span>
          </button>
        </form>
      ) : (
        <form
          id="panel-hotel"
          role="tabpanel"
          aria-labelledby="tab-hotel"
          onSubmit={handleHotelSearch}
          className="bg-white rounded-2xl shadow-xl border border-brand-slate"
        >
          <div className="p-4 md:p-2 flex flex-col md:flex-row items-center gap-4">
            <div className={cellClass}>
              <MapPin className="text-brand-teal shrink-0" size={20} />
              <label className="flex flex-col w-full">
                <span className={labelClass}>{t.cityOrArea}</span>
                <input
                  id="hotel-destino"
                  type="text"
                  list="hotel-sugerencias"
                  placeholder={t.cityPlaceholder}
                  value={hotelDestination}
                  onChange={(event) => setHotelDestination(event.target.value)}
                  className={cn(fieldClass, "cursor-text placeholder:text-brand-navy/40")}
                  autoComplete="off"
                />
                <datalist id="hotel-sugerencias">
                  {hotelSuggestions.map((item) => (
                    <option key={item} value={item} />
                  ))}
                </datalist>
              </label>
            </div>

            <div className={cellClass}>
              <Calendar className="text-brand-teal shrink-0" size={20} />
              <label className="flex flex-col w-full">
                <span className={labelClass}>{t.checkin}</span>
                <input
                  id="hotel-entrada"
                  type="date"
                  min={todayIso()}
                  suppressHydrationWarning
                  value={checkin}
                  onChange={(event) => setCheckin(event.target.value)}
                  className={fieldClass}
                />
              </label>
            </div>

            <div className={cellClass}>
              <Calendar className="text-brand-teal shrink-0" size={20} />
              <label className="flex flex-col w-full">
                <span className={labelClass}>{t.checkout}</span>
                <input
                  id="hotel-salida"
                  type="date"
                  min={checkin || todayIso()}
                  suppressHydrationWarning
                  value={checkout}
                  onChange={(event) => setCheckout(event.target.value)}
                  className={fieldClass}
                />
              </label>
            </div>

            <div className={cn(cellClass, "md:border-r-0 border-b-0")}>
              <Users className="text-brand-teal shrink-0" size={20} />
              <div className="grid grid-cols-3 gap-2 w-full">
                <label className="flex flex-col min-w-0">
                  <span className={labelClass}>{t.adults}</span>
                  <select id="hotel-adultos" value={adults} onChange={(e) => setAdults(Number(e.target.value))} className={fieldClass}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col min-w-0">
                  <span className={labelClass}>{t.children}</span>
                  <select id="hotel-ninos" value={children} onChange={(e) => setChildren(Number(e.target.value))} className={fieldClass}>
                    {[0, 1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col min-w-0">
                  <span className={labelClass}>{t.rooms}</span>
                  <select id="hotel-habitaciones" value={rooms} onChange={(e) => setRooms(Number(e.target.value))} className={fieldClass}>
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <button
              type="submit"
              aria-label={t.searchBooking}
              title={t.searchBooking}
              className="w-full md:w-auto mt-2 md:mt-0 bg-brand-navy text-white p-4 rounded-xl hover:bg-brand-navy/90 transition-colors flex items-center justify-center gap-2"
            >
              <Search size={24} />
              <span className="md:hidden text-sm font-bold uppercase tracking-wider">{t.searchHotels}</span>
            </button>
          </div>

          <div className="flex flex-col gap-1 border-t border-brand-slate px-6 py-3 text-xs text-brand-navy/60 md:flex-row md:items-center md:justify-between">
            {hotelError ? (
              <p role="alert" className="font-semibold text-red-700">{hotelError}</p>
            ) : (
              <p>
                {t.bookingNote}
              </p>
            )}
            <button
              type="button"
              onClick={() => setMode("paquete")}
              className="text-left font-bold text-brand-teal hover:underline md:text-right"
            >
              {t.fullPackage}
            </button>
          </div>
        </form>
      )}
    </section>
  );
};

export default BookingBar;
