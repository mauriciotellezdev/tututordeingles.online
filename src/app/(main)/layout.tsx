import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Manrope } from "next/font/google";
import { headers } from "next/headers";
import "../globals.css";

import Header from "./layout/header";
import Footer from "./layout/footer";
import { AnalyticsAndConsent } from "@/shared/analytics/analytics-and-consent";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const BASE =
  process.env.NEXT_PUBLIC_APP_URL || "https://tututordeingles.online";

export async function generateMetadata(): Promise<Metadata> {
  const hdrs = await headers();
  const pathname = hdrs.get("x-pathname") || "/";

  return {
    title: {
      default:
        "Tu Tutor de Inglés — Clases individuales en línea por WhatsApp",
      template: "%s | Tu Tutor de Inglés",
    },
    description:
      "Clases individuales de inglés por WhatsApp desde cualquier lugar de México. Mejora tu comprensión lectora, pronunciación y fluidez con historias personalizadas. Primera sesión introductoria de 30 minutos gratis.",
    keywords: [
      "clases de inglés en línea",
      "tutor de inglés por WhatsApp",
      "comprensión lectora en inglés",
      "pronunciación de inglés",
      "clases de inglés individuales México",
      "inglés para trabajar en Estados Unidos",
    ],
    metadataBase: new URL(BASE),
    alternates: {
      canonical: `${BASE}${pathname}`,
    },
    openGraph: {
      title: "Tu Tutor de Inglés — Clases individuales por WhatsApp",
      description:
        "Clases individuales de inglés por WhatsApp desde cualquier lugar de México. Lee, comprende y habla con naturalidad.",
      url: "/",
      siteName: "Tu Tutor de Inglés",
      locale: "es_MX",
      type: "website",
      images: [
        {
          url: "/og-image",
          width: 1200,
          height: 630,
          alt: "Clases individuales de inglés en línea por WhatsApp",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Tu Tutor de Inglés — Clases individuales por WhatsApp",
      description:
        "Clases individuales de inglés por WhatsApp desde cualquier lugar de México.",
      images: ["/og-image"],
    },
    icons: {
      icon: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${plusJakarta.variable} ${manrope.variable} bg-[#0f1729] text-white antialiased`}
      >
        <Header />
        {children}
        <Footer />
        <AnalyticsAndConsent />
      </body>
    </html>
  );
}
