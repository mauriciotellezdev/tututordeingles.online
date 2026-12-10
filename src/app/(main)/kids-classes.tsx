import {
  BookOpen,
  Puzzle,
  SpellCheck,
  Gamepad2,
  PenLine,
  Smile,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { whatsappHref } from "@/shared/seo/business";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const activities = [
  {
    icon: BookOpen,
    title: "Comprensión lectora",
    body: "Leemos cuentos cortos y platicamos de lo que pasó: quién, qué, dónde y por qué.",
    accent: "text-sky-600",
    ring: "bg-sky-50",
  },
  {
    icon: Puzzle,
    title: "Vocabulario",
    body: "Palabras nuevas con juegos, dibujos y temas que le gustan: animales, dinosaurios, videojuegos y más.",
    accent: "text-amber-600",
    ring: "bg-amber-50",
  },
  {
    icon: SpellCheck,
    title: "Sintaxis",
    body: "Armamos oraciones como piezas de Lego: qué va primero y qué cambia si movemos las piezas.",
    accent: "text-emerald-600",
    ring: "bg-emerald-50",
  },
  {
    icon: Gamepad2,
    title: "Juegos",
    body: "Juegos de palabras, adivinanzas y retos para aprender sin sentir que es tarea.",
    accent: "text-rose-600",
    ring: "bg-rose-50",
  },
  {
    icon: PenLine,
    title: "Cuentos divertidos",
    body: "Leemos y escribimos cuentos chistosos juntos. Inventamos personajes y finales absurdos.",
    accent: "text-violet-600",
    ring: "bg-violet-50",
  },
  {
    icon: Smile,
    title: "Lectura y escritura",
    body: "Practica leyendo en voz alta y escribiendo sus propias historias, a su ritmo y a su nivel.",
    accent: "text-orange-600",
    ring: "bg-orange-50",
  },
];

export default function KidsClasses() {
  return (
    <section
      className="border-t border-slate-200/70 bg-[#F8FAFC] px-6 py-24"
      id="ninos"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C81D25] uppercase"
            style={font}
          >
            Clases para niños
          </p>
          <h2
            className="text-3xl font-extrabold tracking-tight text-[#0E295C] md:text-4xl"
            style={font}
          >
            Aprender inglés también{" "}
            <span className="text-[#C81D25]">puede ser diversión.</span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600"
            style={font}
          >
            Clases 1 a 1 para niños de todas las edades. El material se adapta a
            su edad y su nivel: si apenas empieza, empezamos por ahí; si ya lee
            en inglés, subimos la dificultad.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((a) => {
            const Icon = a.icon;
            return (
              <div
                key={a.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span
                  className={`mb-4 flex size-11 items-center justify-center rounded-xl ${a.ring}`}
                >
                  <Icon className={`size-5 ${a.accent}`} />
                </span>
                <h3
                  className="mb-2 text-lg font-bold text-[#0E295C]"
                  style={font}
                >
                  {a.title}
                </h3>
                <p
                  className="text-sm leading-relaxed text-slate-600"
                  style={font}
                >
                  {a.body}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-6 rounded-3xl bg-[#0E295C] p-7 text-center text-white shadow-lg shadow-[#0E295C]/12 sm:flex-row sm:p-8 sm:text-left"
          style={font}
        >
          <div>
            <p className="text-base font-bold text-white">
              Clases individuales, no grupos
            </p>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-blue-100/85">
              Cada niño avanza a su ritmo, con juegos y cuentos elegidos para su
              edad y su nivel. $50 MXN por hora, igual que las clases para
              adultos.
            </p>
          </div>
          <a
            href={whatsappHref(
              "Hola, me interesa una clase de inglés para mi hijo/a."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
          >
            <MessageCircle className="size-4" />
            Agendar por WhatsApp
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
