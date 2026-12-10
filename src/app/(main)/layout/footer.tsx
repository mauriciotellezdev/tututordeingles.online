"use client";
import Link from "next/link";
import { whatsappHref } from "@/shared/seo/business";

const currentYear = new Date().getFullYear();

const links = {
  navegacion: [
    { label: "Cómo funciona", href: "/#como-funciona" },
    { label: "Clases para niños", href: "/#ninos" },
    { label: "Precios", href: "/#precios" },
    { label: "Preguntas frecuentes", href: "/#preguntas" },
    { label: "Contacto", href: "/join" },
    { label: "Blog", href: "/blog" },
  ],
  entrevistas: [
    { label: "Guía en español", href: "/ingles-para-entrevistas-de-trabajo" },
    { label: "English version", href: "/english-for-job-interviews" },
    {
      label: "Tell me about yourself",
      href: "/como-responder-tell-me-about-yourself-en-ingles",
    },
    { label: "STAR method", href: "/metodo-star-para-entrevistas-en-ingles" },
  ],
  contacto: [
    {
      label: "WhatsApp",
      href: whatsappHref("Hola, me interesan las clases de inglés."),
    },
  ],
  legal: [
    { label: "Aviso de Privacidad", href: "/aviso-de-privacidad" },
    { label: "Términos", href: "/terminos" },
    { label: "Reembolsos", href: "/reembolsos" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0a1120] px-6 pt-16 pb-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 grid grid-cols-2 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              className="text-lg font-bold tracking-tight text-white"
            >
              Tu Tutor{" "}
              <span className="font-light text-blue-400">de Inglés</span>
            </Link>
            <p
              className="mt-4 max-w-[200px] text-xs leading-relaxed text-white/25"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Clases de inglés 1 a 1 por WhatsApp. Niños y adultos, $50 MXN por
              hora.
            </p>
            <p
              className="mt-3 text-[11px] font-medium text-white/30"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Tehuacán, Puebla · México
            </p>
          </div>

          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <p
                className="mb-5 text-[9px] font-semibold tracking-[0.25em] text-white/20 uppercase"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </p>
              <ul className="space-y-3">
                {items.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-white/30 transition-colors duration-200 hover:text-white"
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="text-xs font-medium text-white/30 transition-colors duration-200 hover:text-white"
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p
            className="text-[10px] text-white/15"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            © {currentYear} Tu Tutor de Inglés — Todos los derechos reservados.
          </p>
          <p
            className="text-[10px] text-white/15"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Clases por WhatsApp · Pago en OXXO o transferencia
          </p>
        </div>
      </div>
    </footer>
  );
}
