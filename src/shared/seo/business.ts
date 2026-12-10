// Central NAP (Name / Address / Phone) and business facts for Tu Tutor de
// Inglés. Used by structured data and page copy so the contact details and
// pricing stay consistent across the site.

export const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://tututordeingles.online";

// Contact happens over WhatsApp. NEXT_PUBLIC_WHATSAPP can override the number
// (full number, country code, digits only). Falls back to +52 222 511 8581.
const RAW_WHATSAPP = (
  process.env.NEXT_PUBLIC_WHATSAPP || "522225118581"
).replace(/\D/g, "");

export const WHATSAPP_NUMBER = RAW_WHATSAPP;
export const WHATSAPP_DISPLAY = "+52 222 511 8581";
export const PHONE_NUMBER = RAW_WHATSAPP;

/** WhatsApp deep link, optionally prefilled with a message. */
export function whatsappHref(message?: string): string {
  const base = RAW_WHATSAPP
    ? `https://wa.me/${RAW_WHATSAPP}`
    : "https://wa.me/";
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Kept for links that still point at the contact page.
export const JOIN_PATH = "/join";

export const HOURLY_RATE_MXN = 50;

export const BUSINESS = {
  name: "Tu Tutor de Inglés",
  legalName: "Tu Tutor de Inglés",
  founder: "Mauricio Tellez",
  phone: PHONE_NUMBER ? `+${PHONE_NUMBER}` : "",
  url: BASE_URL,
  city: "Tehuacán",
  state: "Puebla",
  stateCode: "PUE",
  country: "México",
  countryCode: "MX",
  // Approximate city-center coordinates (Tehuacán, Puebla).
  geo: { lat: 18.4616, lng: -97.4028 },
  priceRange: "$",
  currency: "MXN",
  languages: ["es", "en"],
  areaServed: ["Tehuacán", "Puebla"],
} as const;

export const JOIN_CTA = "Escríbeme por WhatsApp";
