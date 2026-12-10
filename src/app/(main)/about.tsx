"use client";

import { Button } from "@/shared/ui/button";
import Image from "next/image";
import { ChevronRight, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/shared/seo/business";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const credentials = [
  { icon: "🇺🇸", text: "Instructor estadounidense, inglés nativo" },
  { icon: "🎯", text: "Clases 1 a 1, niños y adultos" },
  { icon: "💬", text: "Por WhatsApp, desde donde estés" },
];

export default function AboutTutor() {
  return (
    <section
      className="border-t border-white/[0.05] bg-[#0f1729] px-6 py-28"
      id="nosotros"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        {/* Left — photo */}
        <div className="relative flex justify-center">
          <div className="relative w-[300px] md:w-[360px]">
            <div className="absolute inset-0 scale-110 rounded-2xl bg-blue-500/10 blur-3xl" />
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1a2a50]">
              <Image
                src="/tutor-avatar.png"
                alt="Instructor de inglés"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right — copy */}
        <div>
          <p
            className="mb-5 text-[11px] font-medium tracking-[0.3em] text-blue-400 uppercase"
            style={font}
          >
            Clases 1 a 1
          </p>
          <h2
            className="mb-5 text-3xl leading-tight font-bold text-white md:text-4xl"
            style={font}
          >
            Un tutor para ti,
            <br />
            <span className="text-blue-400">no un salón de clases.</span>
          </h2>
          <p
            className="mb-5 text-sm leading-relaxed text-white/50"
            style={font}
          >
            Clases de inglés individuales por WhatsApp, para niños y adultos.
            Nada de exámenes ni libros de texto: conversamos, leemos, jugamos y
            practicamos justo lo que necesitas.
          </p>
          <p
            className="mb-8 text-sm leading-relaxed text-white/50"
            style={font}
          >
            Un instructor estadounidense adapta cada clase a tu edad y tu nivel,
            para que pierdas el miedo a hablar en un ambiente relajado.
          </p>

          <ul className="mb-10 space-y-3">
            {credentials.map((c, i) => (
              <li
                key={i}
                className="flex items-center gap-3 text-sm text-white/60"
                style={font}
              >
                <span className="text-base">{c.icon}</span>
                {c.text}
              </li>
            ))}
          </ul>

          <a
            href={whatsappHref("Hola, quiero agendar una clase de inglés.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-6 text-sm font-semibold tracking-wide text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-[1.02] hover:bg-emerald-400"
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
