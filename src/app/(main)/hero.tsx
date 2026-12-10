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
    icon: Smile,
    title: "Niños y Padres de Familia",
    body: "Aprende jugando, con cuentos, vocabulario y confianza desde el primer día.",
    iconBg: "bg-rose-50 text-[#C81D25]",
  },
  {
    icon: GraduationCap,
    title: "Adolescentes",
    body: "Mejora tus calificaciones y prepárate para hablar con seguridad en tu futuro.",
    iconBg: "bg-blue-50 text-[#0E295C]",
  },
  {
    icon: Briefcase,
    title: "Universitarios y Profesionistas",
    body: "Avanza en tu carrera, entrevistas en inglés y nuevas oportunidades.",
    iconBg: "bg-emerald-50 text-[#16A34A]",
  },
];

const highlights = [
  "Clases personalizadas 1 a 1",
  "Todos los niveles",
  "Horarios flexibles",
  "En línea por WhatsApp",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_#EFF6FF_0%,_#FFFFFF_58%)] pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left — clean editorial copy + CTA */}
        <div className="lg:col-span-7">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0E295C]/12 bg-[#EFF6FF] px-4 py-1.5 text-xs font-semibold text-[#0E295C]"
            style={font}
          >
            <span className="size-2 rounded-full bg-[#16A34A]" />
            Clases 1 a 1 por WhatsApp · Todas las edades
          </div>

          <h1
            className="text-4xl leading-[1.08] font-extrabold tracking-tight text-[#0E295C] sm:text-5xl lg:text-[3.5rem]"
            style={font}
          >
            Clases de inglés
            <br />
            para hablar <span className="text-[#C81D25]">de verdad.</span>
          </h1>

          <p
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            style={font}
          >
            ¿Ya estudiaste inglés pero todavía te cuesta hablarlo? Aprende,
            practica y habla en sesiones privadas 1 a 1 por WhatsApp con un
            instructor estadounidense nativo.
          </p>

          <ul
            className="mt-7 grid max-w-lg grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2"
            style={font}
          >
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0E295C]/10 text-[#0E295C]">
                  <Check className="size-3 stroke-[2.75]" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref(
                "Hola, me interesa tomar clases de inglés por WhatsApp."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="flex items-center gap-2 rounded-full bg-[#16A34A] px-7 py-6 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-all duration-200 hover:bg-[#15803D]"
                style={font}
              >
                <MessageCircle className="size-4" />
                Escríbeme por WhatsApp
              </Button>
            </a>
            <a href="#precios">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full border-slate-300 bg-white px-7 py-6 text-sm font-semibold text-[#0E295C] transition-all duration-200 hover:border-[#0E295C]/40 hover:bg-slate-50"
                style={font}
              >
                Ver precios
                <ChevronRight className="size-4" />
              </Button>
            </a>
          </div>

          <div
            className="mt-10 flex flex-wrap gap-8 border-t border-slate-200/80 pt-7"
            style={font}
          >
            {[
              { value: "$50 MXN", label: "Por hora, siempre" },
              { value: "1 a 1", label: "Clases privadas" },
              { value: "OXXO / SPEI", label: "Pago sencillo" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-extrabold text-[#0E295C]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — clean audience & pricing card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(14,41,92,0.14)] sm:p-7">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <p
                className="text-xs font-bold tracking-[0.14em] text-slate-500 uppercase"
                style={font}
              >
                Para todas las edades
              </p>
              <span
                className="rounded-full border border-[#C81D25]/15 bg-rose-50 px-3 py-1 text-xs font-bold text-[#C81D25]"
                style={font}
              >
                $50 MXN / hora
              </span>
            </div>

            <div className="space-y-3">
              {audiences.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4 transition-colors hover:border-slate-200"
                    style={font}
                  >
                    <span
                      className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                    >
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-sm font-bold text-[#0E295C]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="mt-5 flex items-center justify-between rounded-2xl bg-[#0E295C] px-5 py-4 text-white"
              style={font}
            >
              <div>
                <p className="text-xs font-medium text-blue-200">
                  Enfoque 100% práctico
                </p>
                <p className="text-sm font-bold">Aprende · Practica · Habla</p>
              </div>
              <a
                href={whatsappHref("Hola, quiero agendar una clase de inglés.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="size-3.5" />
                Agendar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
