"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "../ui/whatsapp-button";

const navLinks = [
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Niños", href: "/#ninos" },
  { label: "Precios", href: "/#precios" },
  { label: "Preguntas", href: "/#preguntas" },
  { label: "Blog", href: "/blog" },
];

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-baseline gap-1.5 font-heading leading-none">
      <span
        className={`text-2xl font-black uppercase ${inverted ? "text-primary-foreground" : "text-navy"}`}
      >
        Tu Tutor
      </span>
      <span
        className={`text-xl font-extrabold italic ${inverted ? "text-sun" : "text-flag"}`}
      >
        de Inglés
      </span>
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b-4 border-flag bg-card shadow-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" aria-label="Tu Tutor de Inglés, inicio">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading text-lg font-bold tracking-wide text-navy uppercase transition-colors duration-200 hover:text-flag"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton size="sm" message="Hola, me interesan las clases de inglés.">
            WhatsApp
          </WhatsAppButton>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-lg text-navy md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <div
        id="menu-movil"
        className={`overflow-hidden bg-card transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav aria-label="Móvil" className="flex flex-col gap-4 px-4 py-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-heading text-xl font-bold text-navy uppercase hover:text-flag"
            >
              {link.label}
            </Link>
          ))}
          <WhatsAppButton
            size="sm"
            message="Hola, me interesan las clases de inglés."
            onClick={() => setMenuOpen(false)}
            className="w-fit"
          >
            WhatsApp
          </WhatsAppButton>
        </nav>
      </div>
    </header>
  );
}
