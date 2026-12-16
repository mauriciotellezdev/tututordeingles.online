"use client";

import Link from "next/link";
import { Button } from "@/shared/ui/button";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const credentials = [
  { icon: "🇺🇸", text: "Instructor estadounidense, inglés nativo" },
  { icon: "📖", text: "Lecturas y vocabulario que avanzan contigo" },
  {
    icon: "🎯",
    text: "Práctica enfocada en tus metas personales y profesionales",
  },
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
            Inglés para quienes ya empezaron
          </p>
          <h2
            className="mb-5 text-3xl leading-tight font-bold text-white md:text-4xl"
            style={font}
          >
            De estudiar inglés
            <br />
            <span className="text-blue-400">a usarlo con confianza.</span>
          </h2>
          <p
            className="mb-5 text-sm leading-relaxed text-white/50"
            style={font}
          >
            Este método es para quienes ya estudiaron inglés en la escuela y
            sienten que eso no bastó para alcanzar sus metas al hablar. No es un
            curso para empezar desde cero: partimos del inglés que ya conoces y
            lo convertimos en comprensión, vocabulario y expresión natural.
          </p>
          <p
            className="mb-8 text-sm leading-relaxed text-white/50"
            style={font}
          >
            Cada sesión individual usa lecturas breves, correcciones cuidadosas
            de pronunciación y preguntas de comprensión. Las historias pueden
            reflejar tu profesión y tus planes de estudiar o trabajar en Estados
            Unidos o Canadá.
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

          <Link href="/join">
            <Button
              size="lg"
              className="flex items-center gap-2 rounded-full bg-blue-500 px-7 py-6 text-sm font-semibold tracking-wide text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02] hover:bg-blue-400"
              style={font}
            >
              Conoce las sesiones
              <ChevronRight className="size-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
