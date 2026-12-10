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
    accent: "text-[#0B2866]",
    ring: "border-sky-300 bg-sky-100",
    card: "border-sky-200 hover:border-sky-400",
  },
  {
    icon: Puzzle,
    title: "Vocabulario",
    body: "Palabras nuevas con juegos, dibujos y temas que le gustan: animales, dinosaurios, videojuegos y más.",
    accent: "text-amber-700",
    ring: "border-amber-300 bg-amber-100",
    card: "border-amber-200 hover:border-amber-400",
  },
  {
    icon: SpellCheck,
    title: "Sintaxis",
    body: "Armamos oraciones como piezas de Lego: qué va primero y qué cambia si movemos las piezas.",
    accent: "text-emerald-700",
    ring: "border-emerald-300 bg-emerald-100",
    card: "border-emerald-200 hover:border-emerald-400",
  },
  {
    icon: Gamepad2,
    title: "Juegos",
    body: "Juegos de palabras, adivinanzas y retos para aprender sin sentir que es tarea.",
    accent: "text-[#D61F2C]",
    ring: "border-rose-300 bg-rose-100",
    card: "border-rose-200 hover:border-rose-400",
  },
  {
    icon: PenLine,
    title: "Cuentos divertidos",
    body: "Leemos y escribimos cuentos chistosos juntos. Inventamos personajes y finales absurdos.",
    accent: "text-violet-700",
    ring: "border-violet-300 bg-violet-100",
    card: "border-violet-200 hover:border-violet-400",
  },
  {
    icon: Smile,
    title: "Lectura y escritura",
    body: "Practica leyendo en voz alta y escribiendo sus propias historias, a su ritmo y a su nivel.",
    accent: "text-orange-700",
    ring: "border-orange-300 bg-orange-100",
    card: "border-orange-200 hover:border-orange-400",
  },
];

export default function KidsClasses() {
  return (
    <section
      className="relative overflow-hidden border-t border-amber-200/60 bg-gradient-to-b from-[#FFFDF2] via-[#FFF9F0] to-[#F0F5FC] px-6 py-24"
      id="ninos"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <span
            className="mb-3 inline-block rounded-full bg-[#D61F2C] px-4 py-1 text-xs font-extrabold tracking-widest text-white uppercase shadow-sm"
            style={font}
          >
            Niños y padres de familia
          </span>
          <h2
            className="mt-2 text-3xl font-black text-[#0B2866] md:text-4xl"
            style={font}
          >
            Aprender inglés también{" "}
            <span className="text-[#D61F2C]">puede ser diversión.</span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed font-medium text-slate-600"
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
                className={`rounded-2xl border-2 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${a.card}`}
              >
                <span
                  className={`mb-4 flex size-12 items-center justify-center rounded-xl border ${a.ring}`}
                >
                  <Icon className={`size-5 ${a.accent}`} />
                </span>
                <h3
                  className="mb-2 text-lg font-extrabold text-[#0B2866]"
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
          className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-5 rounded-2xl border-2 border-[#D61F2C] bg-[#D61F2C] p-7 text-center text-white shadow-lg shadow-[#D61F2C]/20 sm:flex-row sm:text-left"
          style={font}
        >
          <div>
            <p className="text-base font-black tracking-wide text-[#FACC15] uppercase">
              Aprende jugando y con confianza
            </p>
            <p className="mt-1 text-sm leading-relaxed text-red-50">
              Clases individuales, no grupos. Cada niño avanza a su ritmo por{" "}
              <strong className="text-white">$50 MXN por hora</strong>, igual
              que las clases para adultos.
            </p>
          </div>
          <a
            href={whatsappHref(
              "Hola, me interesa una clase de inglés para mi hijo/a."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition-all hover:scale-[1.03] hover:bg-[#15803D]"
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
