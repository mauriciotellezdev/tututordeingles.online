// Central NAP (Name / Address / Phone) and local-SEO facts for Tu Tutor de
// Inglés. Used by structured data and page copy for nationwide online lessons.
// consistent across the site.

export const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://tututordeingles.online";

// Where every "join us" CTA points. The site is now an in-person conversation
// club: visitors register at /join (name + phone) and we call them. No online
// payment, no WhatsApp deep-links.
export const JOIN_PATH = "/join";

// Optional public phone for structured data (NAP). Digits only, incl. country
// code, via NEXT_PUBLIC_PHONE. Optional on purpose — a missing value simply
// omits the telephone from schema rather than failing the build.
const RAW_PHONE = (
  process.env.NEXT_PUBLIC_PHONE ||
  process.env.NEXT_PUBLIC_WHATSAPP ||
  ""
).replace(/\D/g, "");
export const PHONE_NUMBER = RAW_PHONE;

export const BUSINESS = {
  name: "Tu Tutor de Inglés",
  legalName: "Tu Tutor de Inglés",
  founder: "Mauricio Tellez",
  email: "mauricio@tututordeingles.online",
  phone: PHONE_NUMBER ? `+${PHONE_NUMBER}` : "",
  url: BASE_URL,
  // Online lessons are available throughout Mexico.
  city: "",
  state: "",
  stateCode: "PUE",
  country: "México",
  countryCode: "MX",
  geo: null,
  priceRange: "$$",
  currency: "MXN",
  languages: ["es", "en"],
  areaServed: ["México"],
} as const;

export const JOIN_CTA = "Reserva tu lugar";
