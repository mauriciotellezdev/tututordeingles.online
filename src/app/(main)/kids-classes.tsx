import Image from "next/image";
import {
  BookOpen,
  Puzzle,
  SpellCheck,
  Gamepad2,
  PenLine,
  Smile,
} from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { WhatsAppButton } from "./ui/whatsapp-button";

const activities = [
  {
    icon: BookOpen,
    title: "Comprensión lectora",
    body: "Leemos cuentos cortos y platicamos de lo que pasó: quién, qué, dónde y por qué.",
  },
  {
    icon: Puzzle,
    title: "Vocabulario",
    body: "Palabras nuevas con juegos, dibujos y temas que le gustan: animales, dinosaurios, videojuegos y más.",
  },
  {
    icon: SpellCheck,
    title: "Sintaxis",
    body: "Armamos oraciones como piezas de Lego: qué va primero y qué cambia si movemos las piezas.",
  },
  {
    icon: Gamepad2,
    title: "Juegos",
    body: "Juegos de palabras, adivinanzas y retos para aprender sin sentir que es tarea.",
  },
  {
    icon: PenLine,
    title: "Cuentos divertidos",
    body: "Leemos y escribimos cuentos chistosos juntos. Inventamos personajes y finales absurdos.",
  },
  {
    icon: Smile,
    title: "Lectura y escritura",
    body: "Practica leyendo en voz alta y escribiendo sus propias historias, a su ritmo y a su nivel.",
  },
];

const tiles = ["bg-navy", "bg-flag", "bg-wa"];

export default function KidsClasses() {
  return (
    <section id="ninos" className="bg-background px-4 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-14 lg:grid-cols-12">
        <div className="relative lg:sticky lg:top-24 lg:col-span-5">
          <div className="-rotate-2 overflow-hidden rounded-3xl border-8 border-card shadow-2xl ring-1 ring-navy/10">
            <Image
              src="/images/nino-clase.png"
              alt="Una niña tomando su clase de inglés por celular junto a su mamá"
              width={1024}
              height={1024}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full"
            />
          </div>
          <p className="absolute -right-2 -bottom-5 rotate-3 rounded-xl border-4 border-card bg-flag px-5 py-2 font-heading text-2xl font-black text-primary-foreground uppercase italic shadow-lg sm:text-3xl">
            Aprende jugando
          </p>
        </div>

        <div className="flex flex-col gap-10 lg:col-span-7">
          <SectionHeading
            align="left"
            eyebrow="Clases para niños"
            title={
              <>
                Aprender inglés también{" "}
                <span className="text-flag">puede ser diversión.</span>
              </>
            }
            description="Clases 1 a 1 para niños de todas las edades. El material se adapta a su edad y su nivel: si apenas empieza, empezamos por ahí; si ya lee en inglés, subimos la dificultad."
          />

          <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {activities.map((a, i) => {
              const Icon = a.icon;
              return (
                <li key={a.title} className="flex gap-4">
                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-full text-primary-foreground ${tiles[i % tiles.length]}`}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-heading text-2xl leading-none font-extrabold text-navy uppercase">
                      {a.title}
                    </h3>
                    <p className="text-base leading-relaxed text-navy/80">
                      {a.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-5 rounded-2xl bg-navy p-6 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex flex-col gap-1">
              <p className="font-heading text-2xl font-extrabold uppercase">
                Clases individuales, no grupos
              </p>
              <p className="max-w-md text-base leading-relaxed text-primary-foreground/85">
                Cada niño avanza a su ritmo. $50 MXN por hora, igual que las
                clases para adultos.
              </p>
            </div>
            <WhatsAppButton
              message="Hola, me interesa una clase de inglés para mi hijo/a."
              className="shrink-0"
            >
              Agendar
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
