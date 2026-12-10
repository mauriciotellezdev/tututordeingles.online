"use client";

import { useState, useEffect } from "react";
import { Button } from "@/shared/ui/button";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { whatsappHref } from "@/shared/seo/business";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Cómo funciona", href: "/#como-funciona" },
    { label: "Niños", href: "/#ninos" },
    { label: "Precios", href: "/#precios" },
    { label: "Preguntas", href: "/#preguntas" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/90 bg-white/95 shadow-xs backdrop-blur-md"
          : "border-slate-200/60 bg-white/90 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <span className="text-lg font-extrabold tracking-tight text-[#0E295C] transition-colors group-hover:text-[#0E295C]/80">
            Tu Tutor{" "}
            <span className="font-semibold text-[#C81D25]">de Inglés</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-7 md:flex"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-[#0E295C]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div
          className="hidden items-center gap-3 md:flex"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <a
            href={whatsappHref("Hola, me interesan las clases de inglés.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="sm"
              className="flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#15803D]"
            >
              <MessageCircle className="size-4" />
              WhatsApp
            </Button>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span
            className={`block h-0.5 w-5 bg-[#0E295C] transition-all duration-300 ${menuOpen ? "translate-y-[8px] rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-[#0E295C] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-[#0E295C] transition-all duration-300 ${menuOpen ? "-translate-y-[8px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-72 border-b border-slate-200" : "max-h-0"
        } bg-white`}
      >
        <nav
          className="flex flex-col gap-4 px-6 py-5"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-slate-700 transition-colors duration-200 hover:text-[#0E295C]"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 border-t border-slate-100 pt-3">
            <a
              href={whatsappHref("Hola, me interesan las clases de inglés.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <Button
                size="sm"
                className="flex w-fit items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#15803D]"
              >
                <MessageCircle className="size-4" />
                WhatsApp
              </Button>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
