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
    const onScroll = () => setScrolled(window.scrollY > 20);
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
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/15 bg-[#0B2866]/95 shadow-lg shadow-[#0B2866]/15 backdrop-blur-md"
          : "border-b border-white/10 bg-[#0B2866]/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#D61F2C] text-sm font-black text-white shadow-sm">
            T
          </span>
          <span className="text-lg font-extrabold tracking-tight text-white transition-colors group-hover:text-yellow-300">
            Tu Tutor{" "}
            <span className="font-semibold text-yellow-300">de Inglés</span>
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
              className="text-sm font-semibold text-blue-100/85 transition-colors duration-200 hover:text-yellow-300"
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
              className="flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2 text-sm font-bold text-white shadow-md shadow-black/20 transition-all duration-200 hover:scale-[1.03] hover:bg-[#15803D]"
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
            className={`block h-0.5 w-5 bg-white transition-all duration-300 ${menuOpen ? "translate-y-[8px] rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-5 bg-white transition-all duration-300 ${menuOpen ? "-translate-y-[8px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-72 border-b border-white/15" : "max-h-0"
        } bg-[#0B2866]`}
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
              className="text-sm font-semibold text-blue-100/90 transition-colors duration-200 hover:text-yellow-300"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 border-t border-white/15 pt-3">
            <a
              href={whatsappHref("Hola, me interesan las clases de inglés.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <Button
                size="sm"
                className="flex w-fit items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2 text-sm font-bold text-white shadow-md hover:bg-[#15803D]"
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
