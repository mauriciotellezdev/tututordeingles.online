"use client";

import { Button } from "@/shared/ui/button";
import { Check, ChevronRight, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/shared/seo/business";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const highlights = [
  "Instructor estadounidense, inglés nativo",
  "Clases 1 a 1 para niños, adolescentes y adultos",
  "Sin libros aburridos ni exámenes de admisión",
  "Todo por WhatsApp, en el horario que acordemos",
];

export default function AboutTutor() {
  return (
    <section
      className="border-t border-slate-200/70 bg-[#F8FAFC] px-6 py-24"
      id="nosotros"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-12">
        {/* Left — copy */}
        <div className="md:col-span-7">
          <p
            className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C81D25] uppercase"
            style={font}
          >
            Clases 1 a 1
          </p>
          <h2
            className="mb-5 text-3xl leading-tight font-extrabold tracking-tight text-[#0E295C] md:text-4xl"
            style={font}
          >
            Un instructor real,
            <br />
            <span className="text-[#C81D25]">no un salón de clases.</span>
          </h2>
          <p
            className="mb-4 text-sm leading-relaxed text-slate-600 sm:text-base"
            style={font}
          >
            Clases de inglés individuales por WhatsApp para niños, jóvenes y
            adultos. Nada de exámenes ni libros de texto: conversamos, leemos,
            jugamos y practicamos justo lo que necesitas.
          </p>
          <p
            className="text-sm leading-relaxed text-slate-600 sm:text-base"
            style={font}
          >
            Un instructor estadounidense adapta cada sesión a tu edad y tu
            nivel, para que pierdas el miedo a hablar en un ambiente relajado.
          </p>
        </div>

        {/* Right — clean summary card */}
        <div className="md:col-span-5">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs">
            <ul className="mb-7 space-y-3.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-slate-700"
                  style={font}
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#16A34A]">
                    <Check className="size-3 stroke-[2.75]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={whatsappHref("Hola, quiero agendar una clase de inglés.")}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button
                size="lg"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] py-6 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                style={font}
              >
                <MessageCircle className="size-4" />
                Escríbeme por WhatsApp
                <ChevronRight className="size-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
