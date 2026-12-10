import { Check } from "lucide-react";
import { whatsappHref } from "@/shared/seo/business";
import { WhatsAppIcon } from "./ui/whatsapp-icon";

const highlights = [
  "Clases personalizadas 1 a 1",
  "Horarios flexibles",
  "Todos los niveles",
  "En línea por WhatsApp",
  "Enfoque práctico",
  "Mejora tu inglés de verdad",
];

function Rays({ side }: { side: "left" | "right" }) {
  const flip = side === "right" ? "-scale-x-100" : "";
  return (
    <div
      aria-hidden="true"
      className={`absolute top-1/2 hidden -translate-y-1/2 flex-col gap-3 sm:flex ${
        side === "left" ? "-left-2" : "-right-2"
      } ${flip}`}
    >
      <span className="h-2.5 w-10 -rotate-[30deg] rounded-full bg-sun" />
      <span className="h-2.5 w-12 rounded-full bg-sun" />
      <span className="h-2.5 w-10 rotate-[30deg] rounded-full bg-sun" />
    </div>
  );
}

export default function Offer() {
  return (
    <section
      aria-labelledby="oferta"
      className="bg-background px-4 pt-10 pb-16 sm:pt-12 sm:pb-20"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <h2 id="oferta" className="sr-only">
          Lo que incluye cada clase
        </h2>
        <ul className="mx-auto grid grid-cols-1 gap-x-12 gap-y-3 sm:grid-cols-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 font-heading text-2xl font-bold text-navy sm:text-[1.7rem]"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-primary-foreground">
                <Check className="size-5 stroke-[3.5]" aria-hidden="true" />
              </span>
              {item === "En línea por WhatsApp" ? (
                <span>
                  En línea por <span className="text-wa">WhatsApp</span>
                </span>
              ) : (
                item
              )}
            </li>
          ))}
        </ul>

        <div className="relative px-6 sm:px-14">
          <Rays side="left" />
          <Rays side="right" />
          <div className="brush -rotate-1 bg-flag px-6 py-7 sm:px-10 sm:py-9">
            <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-heading font-black text-primary-foreground italic">
              <span className="text-4xl sm:text-6xl">Solo:</span>
              <span className="poster-outline-navy text-8xl leading-none text-sun sm:text-9xl">
                $50
              </span>
              <span className="flex flex-col items-start leading-none">
                <span className="text-5xl sm:text-7xl">pesos</span>
                <span className="text-xl font-extrabold sm:text-3xl">
                  por sesión (1 hora)
                </span>
              </span>
            </p>
          </div>
        </div>

        <a
          href={whatsappHref("Hola, me interesa tomar clases de inglés por WhatsApp.")}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-3xl border-4 border-card bg-wa px-5 py-5 text-primary-foreground shadow-xl ring-2 ring-wa/30 transition-transform duration-200 hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-sun focus-visible:outline-none sm:gap-6 sm:px-8"
        >
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-card text-wa shadow-md transition-transform duration-200 group-hover:rotate-6 sm:size-24">
            <WhatsAppIcon className="size-10 sm:size-16" />
          </span>
          <span className="flex flex-col gap-1 font-heading italic">
            <span className="text-3xl leading-none font-black sm:text-6xl">
              Sesiones por <span className="text-sun">WhatsApp</span>
            </span>
            <span className="text-xl leading-tight font-bold sm:text-3xl">
              {"¡Escríbeme y agenda tu primera clase!"}
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
