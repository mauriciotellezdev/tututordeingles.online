import Link from "next/link";
import { Globe, MousePointerClick } from "lucide-react";
import { whatsappHref } from "@/shared/seo/business";
import { Logo } from "./header";

const currentYear = new Date().getFullYear();

const linkGroups = [
  {
    title: "Navegación",
    items: [
      { label: "Cómo funciona", href: "/#como-funciona" },
      { label: "Clases para niños", href: "/#ninos" },
      { label: "Precios", href: "/#precios" },
      { label: "Preguntas frecuentes", href: "/#preguntas" },
      { label: "Contacto", href: "/join" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Entrevistas",
    items: [
      { label: "Guía en español", href: "/ingles-para-entrevistas-de-trabajo" },
      { label: "English version", href: "/english-for-job-interviews" },
      {
        label: "Tell me about yourself",
        href: "/como-responder-tell-me-about-yourself-en-ingles",
      },
      { label: "STAR method", href: "/metodo-star-para-entrevistas-en-ingles" },
    ],
  },
  {
    title: "Contacto",
    items: [
      {
        label: "WhatsApp",
        href: whatsappHref("Hola, me interesan las clases de inglés."),
      },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Aviso de Privacidad", href: "/aviso-de-privacidad" },
      { label: "Términos", href: "/terminos" },
      { label: "Reembolsos", href: "/reembolsos" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div aria-hidden="true" className="flag-stripes h-3" />
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 pt-14 pb-10">
        <div className="flex flex-col items-center gap-5">
          <Link
            href="/"
            className="flex w-full max-w-3xl items-center justify-center gap-4 rounded-full border-4 border-card bg-navy px-6 py-4 shadow-[0_6px_0_0_var(--flag)] transition-transform duration-200 hover:-translate-y-0.5 sm:gap-6"
          >
            <Globe className="size-8 shrink-0 sm:size-12" aria-hidden="true" />
            <span className="font-heading text-3xl font-extrabold sm:text-6xl">
              tututordeingles.online
            </span>
            <MousePointerClick
              className="hidden size-10 shrink-0 sm:block"
              aria-hidden="true"
            />
          </Link>
          <p className="flex w-full items-center gap-4 font-heading text-xl font-semibold text-primary-foreground/90 italic sm:text-2xl">
            <span aria-hidden="true" className="h-px flex-1 bg-primary-foreground/40" />
            <span className="text-center">
              Tu tutor de inglés en San Sebastián Zinacatepec
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-primary-foreground/40" />
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
            <Logo inverted />
            <p className="text-sm leading-relaxed text-primary-foreground/75">
              Clases de inglés 1 a 1 por WhatsApp. Niños, jóvenes y adultos,
              $50 MXN por hora.
            </p>
            <p className="text-sm font-medium text-primary-foreground/60">
              Tehuacán, Puebla · México
            </p>
          </div>

          {linkGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <p className="font-heading text-lg font-extrabold tracking-wide text-sun uppercase">
                {group.title}
              </p>
              <ul className="flex flex-col gap-2">
                {group.items.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground"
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

        <p className="border-t border-primary-foreground/20 pt-6 text-center text-xs text-primary-foreground/60">
          {`© ${currentYear} Tu Tutor de Inglés. Todos los derechos reservados.`}
        </p>
      </div>
    </footer>
  );
}
