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
    accent: "text-sky-300",
    ring: "border-sky-400/30 bg-sky-400/10",
    glow: "hover:border-sky-400/40",
  },
  {
    icon: Puzzle,
    title: "Vocabulario",
    body: "Palabras nuevas con juegos, dibujos y temas que le gustan: animales, dinosaurios, videojuegos y más.",
    accent: "text-amber-300",
    ring: "border-amber-400/30 bg-amber-400/10",
    glow: "hover:border-amber-400/40",
  },
  {
    icon: SpellCheck,
    title: "Sintaxis",
    body: "Armamos oraciones como piezas de Lego: qué va primero y qué cambia si movemos las piezas.",
    accent: "text-emerald-300",
    ring: "border-emerald-400/30 bg-emerald-400/10",
    glow: "hover:border-emerald-400/40",
  },
  {
    icon: Gamepad2,
    title: "Juegos",
    body: "Juegos de palabras, adivinanzas y retos para aprender sin sentir que es tarea.",
    accent: "text-pink-300",
    ring: "border-pink-400/30 bg-pink-400/10",
    glow: "hover:border-pink-400/40",
  },
  {
    icon: PenLine,
    title: "Cuentos divertidos",
    body: "Leemos y escribimos cuentos chistosos juntos. Inventamos personajes y finales absurdos.",
    accent: "text-violet-300",
    ring: "border-violet-400/30 bg-violet-400/10",
    glow: "hover:border-violet-400/40",
  },
  {
    icon: Smile,
    title: "Lectura y escritura",
    body: "Practica leyendo en voz alta y escribiendo sus propias historias, a su ritmo y a su nivel.",
    accent: "text-orange-300",
    ring: "border-orange-400/30 bg-orange-400/10",
    glow: "hover:border-orange-400/40",
  },
];

export default function KidsClasses() {
  return (
    <section
      className="relative overflow-hidden bg-[#0a0a0a] px-6 py-28"
      id="ninos"
    >
      <div className="pointer-events-none absolute top-10 left-[8%] h-64 w-64 rounded-full bg-pink-500/10 blur-[90px]" />
      <div className="pointer-events-none absolute right-[6%] bottom-10 h-72 w-72 rounded-full bg-amber-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p
            className="mb-4 text-[11px] font-medium tracking-[0.3em] text-pink-400 uppercase"
            style={font}
          >
            Clases para niños
          </p>
          <h2
            className="text-3xl font-bold text-white md:text-4xl"
            style={font}
          >
            Aprender inglés también
            <br />
            <span className="bg-gradient-to-r from-sky-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
              puede ser diversión.
            </span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/45"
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
                className={`rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1 ${a.glow}`}
              >
                <span
                  className={`mb-5 flex size-12 items-center justify-center rounded-xl border ${a.ring}`}
                >
                  <Icon className={`size-5 ${a.accent}`} />
                </span>
                <h3
                  className="mb-2 text-lg font-semibold text-white"
                  style={font}
                >
                  {a.title}
                </h3>
                <p
                  className="text-sm leading-relaxed text-white/45"
                  style={font}
                >
                  {a.body}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-gradient-to-r from-sky-500/10 via-pink-500/10 to-amber-400/10 p-7 text-center sm:flex-row sm:text-left"
          style={font}
        >
          <div>
            <p className="text-sm font-semibold text-white">
              Clases individuales, no grupos
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/45">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] hover:bg-emerald-400"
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
