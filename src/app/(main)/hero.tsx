"use client";

import { Button } from "@/shared/ui/button";
import {
  Check,
  ChevronRight,
  MessageCircle,
  GraduationCap,
  Smile,
  Briefcase,
} from "lucide-react";
import { whatsappHref } from "@/shared/seo/business";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const audiences = [
  {
    icon: GraduationCap,
    title: "Adolescentes",
    body: "Mejora tus calificaciones y prepárate para el futuro.",
    cardClass: "bg-[#0B2866] text-white border-[#0B2866]",
    accentBar: "bg-[#FACC15]",
    bodyClass: "text-blue-100/90",
  },
  {
    icon: Smile,
    title: "Niños y Padres de Familia",
    body: "Aprende jugando y con confianza.",
    cardClass: "bg-[#D61F2C] text-white border-[#D61F2C]",
    accentBar: "bg-[#FACC15]",
    bodyClass: "text-red-50/95",
  },
  {
    icon: Briefcase,
    title: "Universitarios y Profesionistas",
    body: "Avanza en tu carrera, abre nuevas oportunidades.",
    cardClass: "bg-[#0B2866] text-white border-[#0B2866]",
    accentBar: "bg-[#FACC15]",
    bodyClass: "text-blue-100/90",
  },
];

const checklist = [
  { text: "Clases personalizadas 1 a 1" },
  { text: "Horarios flexibles" },
  { text: "Todos los niveles" },
  { text: "En línea por ", highlight: "WhatsApp" },
  { text: "Enfoque práctico" },
  { text: "Mejora tu inglés de verdad" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#DCEBFF] via-[#F4F8FF] to-white pt-24 pb-20">
      {/* Subtle stylized stars-and-stripes wave backdrop inspired by the flyer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 mx-auto max-w-6xl opacity-20"
      >
        <svg
          viewBox="0 0 1200 260"
          fill="none"
          className="h-auto w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40 C 300 0, 600 85, 1200 20 L 1200 58 C 600 123, 300 38, 0 78 Z"
            fill="#D61F2C"
          />
          <path
            d="M0 95 C 320 55, 620 140, 1200 75 L 1200 112 C 620 177, 320 92, 0 132 Z"
            fill="#D61F2C"
          />
          <path
            d="M0 150 C 340 110, 640 195, 1200 130 L 1200 167 C 640 232, 340 147, 0 187 Z"
            fill="#D61F2C"
          />
          <rect x="0" y="18" width="360" height="170" rx="16" fill="#0B2866" />
          {[38, 92, 146].map((cy, r) =>
            [45, 105, 165, 225, 285].map((cx, c) => (
              <circle
                key={`${r}-${c}`}
                cx={cx + (r % 2 === 1 ? 25 : 0)}
                cy={cy}
                r="5"
                fill="#FFFFFF"
              />
            ))
          )}
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Top headline block */}
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0B2866]/15 bg-white/90 px-4 py-1.5 text-xs font-bold tracking-wider text-[#0B2866] uppercase shadow-sm"
            style={font}
          >
            <span className="size-2 rounded-full bg-[#16A34A]" />
            En línea por WhatsApp · Todas las edades
          </div>

          <h1
            className="text-5xl leading-[0.95] font-black tracking-tight text-[#0B2866] uppercase drop-shadow-sm sm:text-6xl lg:text-7xl"
            style={font}
          >
            Clases de{" "}
            <span className="mt-1 block text-6xl text-[#0B2866] sm:text-7xl lg:text-8xl">
              inglés
            </span>
          </h1>

          <div className="mt-3 inline-flex flex-col items-center">
            <p
              className="text-xl font-extrabold text-[#0B2866] italic sm:text-2xl"
              style={font}
            >
              Aprende <span className="text-[#D61F2C]">•</span> Practica{" "}
              <span className="text-[#D61F2C]">•</span> Habla
            </p>
            <span className="mt-1.5 h-1.5 w-52 rounded-full bg-gradient-to-r from-[#D61F2C] via-[#FACC15] to-[#D61F2C]" />
          </div>

          <p
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed font-medium text-slate-600 sm:text-lg"
            style={font}
          >
            ¿Ya estudiaste inglés pero todavía te cuesta hablarlo? Clases
            particulares <strong className="text-[#0B2866]">1 a 1</strong> con
            instructor estadounidense nativo, directo por WhatsApp.
          </p>
        </div>

        {/* 3 Audience Cards — directly matching the flyer */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {audiences.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex flex-col items-center rounded-2xl border p-6 text-center shadow-lg transition-transform duration-200 hover:-translate-y-1 ${item.cardClass}`}
                style={font}
              >
                <span className="mb-3 inline-flex size-11 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="size-6 text-[#FACC15]" />
                </span>
                <h2 className="text-base font-black tracking-wide uppercase">
                  {item.title}
                </h2>
                <span
                  className={`my-2.5 h-1 w-20 rounded-full ${item.accentBar}`}
                />
                <p
                  className={`text-sm leading-relaxed font-medium ${item.bodyClass}`}
                >
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* 2-Column Checklist + Price Ribbon + WhatsApp CTA Card */}
        <div className="mt-8 rounded-3xl border border-[#0B2866]/10 bg-white p-6 shadow-xl shadow-[#0B2866]/8 sm:p-8">
          <div className="mx-auto grid max-w-3xl gap-x-8 gap-y-3 sm:grid-cols-2">
            {checklist.map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-3 text-base font-bold text-[#0B2866]"
                style={font}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#0B2866] text-white">
                  <Check className="size-3.5 stroke-[3]" />
                </span>
                <span>
                  {item.text}
                  {item.highlight && (
                    <span className="text-[#16A34A]">{item.highlight}</span>
                  )}
                </span>
              </div>
            ))}
          </div>

          {/* Signature Red Price Banner */}
          <div className="mt-7 flex flex-col items-center">
            <div
              className="relative flex w-full max-w-2xl flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl bg-[#D61F2C] px-6 py-4 text-center text-white shadow-lg shadow-[#D61F2C]/25"
              style={font}
            >
              <span className="text-2xl font-extrabold italic sm:text-3xl">
                Solo
              </span>
              <span className="text-4xl font-black tracking-tight text-[#FACC15] drop-shadow-sm sm:text-5xl">
                $50
              </span>
              <div className="flex flex-col items-start text-left leading-tight">
                <span className="text-2xl font-extrabold italic sm:text-3xl">
                  pesos
                </span>
                <span className="text-xs font-bold text-red-50 sm:text-sm">
                  por sesión (1 hora)
                </span>
              </div>
            </div>
          </div>

          {/* WhatsApp Green Banner CTA */}
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappHref(
                "Hola, me interesa tomar clases de inglés por WhatsApp."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-md"
            >
              <Button
                size="lg"
                className="flex h-auto w-full items-center justify-center gap-3 rounded-2xl bg-[#16A34A] px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-[#16A34A]/25 transition-all duration-200 hover:scale-[1.01] hover:bg-[#15803D]"
                style={font}
              >
                <MessageCircle className="size-6 shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block text-base sm:text-lg">
                    Sesiones por{" "}
                    <span className="text-[#FACC15]">WhatsApp</span>
                  </span>
                  <span className="block text-xs font-semibold text-emerald-50">
                    Escríbenos directo · Sin formularios
                  </span>
                </span>
              </Button>
            </a>

            <a href="#precios" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="h-auto w-full rounded-2xl border-2 border-[#0B2866]/20 bg-white px-6 py-4 text-sm font-bold text-[#0B2866] transition-all duration-200 hover:border-[#0B2866] hover:bg-[#F0F5FC]"
                style={font}
              >
                Ver precios
                <ChevronRight className="size-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
