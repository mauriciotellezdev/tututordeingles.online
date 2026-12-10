import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "../globals.css";

import Header from "./layout/header";
import Footer from "./layout/footer";
import { AnalyticsAndConsent } from "@/shared/analytics/analytics-and-consent";

const barlow = Barlow({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#0b2a5b",
};

const BASE =
  process.env.NEXT_PUBLIC_APP_URL || "https://tututordeingles.online";

export const metadata: Metadata = {
  title: {
    default: "Tu Tutor de Inglés — Clases de inglés por WhatsApp",
    template: "%s | Tu Tutor de Inglés",
  },
  description:
    "Clases de inglés 1 a 1 por WhatsApp con instructor estadounidense. Para niños y adultos, todos los niveles. $50 MXN por hora. Pago en OXXO o transferencia bancaria.",
  keywords: [
    "clases de inglés por WhatsApp",
    "clases de inglés para niños",
    "tutor de inglés",
    "clases de inglés en línea",
    "aprender inglés",
    "inglés 1 a 1",
    "clases de inglés en Tehuacán",
  ],
  metadataBase: new URL(BASE),
  openGraph: {
    title: "Tu Tutor de Inglés — Clases de inglés por WhatsApp",
    description:
      "Clases de inglés 1 a 1 por WhatsApp para niños y adultos. Instructor estadounidense. $50 MXN por hora.",
    url: "/",
    siteName: "Tu Tutor de Inglés",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-image",
        width: 1200,
        height: 630,
        alt: "Tu Tutor de Inglés · Clases por WhatsApp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tu Tutor de Inglés — Clases de inglés por WhatsApp",
    description:
      "Clases de inglés 1 a 1 por WhatsApp para niños y adultos. $50 MXN por hora.",
    images: ["/og-image"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${barlow.variable} ${barlowCondensed.variable} scroll-smooth bg-background`}
      suppressHydrationWarning
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <Header />
        {children}
        <Footer />
        <AnalyticsAndConsent />
      </body>
    </html>
  );
}
