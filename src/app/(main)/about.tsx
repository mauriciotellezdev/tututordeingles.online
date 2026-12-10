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
      className="border-t border-slate-200/80 bg-white px-6 py-24"
      id="nosotros"
    >
      <div className="mx-auto max-w-4xl rounded-3xl border-2 border-[#0B2866]/15 bg-gradient-to-br from-[#F8FAFF] to-white p-8 shadow-lg shadow-[#0B2866]/5 md:p-12">
        <div className="text-center">
          <p
            className="mb-3 text-xs font-extrabold tracking-[0.22em] text-[#D61F2C] uppercase"
            style={font}
          >
            Cómo enseñamos
          </p>
          <h2
            className="mb-5 text-3xl leading-tight font-black text-[#0B2866] md:text-4xl"
            style={font}
          >
            Un instructor real,
            <br />
            <span className="text-[#D61F2C]">no un salón de clases.</span>
          </h2>
          <p
            className="mx-auto mb-4 max-w-2xl text-sm leading-relaxed font-medium text-slate-600 sm:text-base"
            style={font}
          >
            Clases de inglés individuales por WhatsApp para niños, jóvenes y
            adultos. Nada de exámenes ni teoría interminable: conversamos,
            leemos, jugamos y practicamos justo lo que necesitas.
          </p>
          <p
            className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base"
            style={font}
          >
            Un instructor estadounidense adapta cada sesión a tu edad y tu
            nivel, para que pierdas el miedo a hablar en un ambiente cómodo y
            práctico.
          </p>
        </div>

        <ul className="mx-auto mb-9 grid max-w-2xl gap-3 sm:grid-cols-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-xl border border-[#0B2866]/10 bg-white px-4 py-3 text-sm font-bold text-[#0B2866] shadow-xs"
              style={font}
            >
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white">
                <Check className="size-3 stroke-[3]" />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="flex justify-center">
          <a
            href={whatsappHref("Hola, quiero agendar una clase de inglés.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="flex items-center gap-2 rounded-full bg-[#16A34A] px-8 py-6 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-[#16A34A]/25 transition-all duration-200 hover:scale-[1.03] hover:bg-[#15803D]"
              style={font}
            >
              <MessageCircle className="size-4" />
              Escríbeme por WhatsApp
              <ChevronRight className="size-4" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
