import { MessageCircle, UserRound, Smartphone } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";

const cards = [
  {
    icon: MessageCircle,
    tile: "bg-flag",
    title: "Habla desde el primer día",
    body: "Las escuelas se enfocan en la gramática. Nosotros nos enfocamos en la confianza y la conversación. Menos teoría, más hablar.",
  },
  {
    icon: UserRound,
    tile: "bg-navy",
    title: "Clases 100% 1 a 1",
    body: "No hay grupos. Toda la atención es para ti o para tu hijo: el ritmo, los temas y el nivel se ajustan en cada clase.",
  },
  {
    icon: Smartphone,
    tile: "bg-wa",
    title: "Por WhatsApp, donde estés",
    body: "Tomas tus clases por WhatsApp desde tu laptop o celular. Sin salones, sin traslados y sin instalar nada.",
  },
];

export default function WhyDifferent() {
  return (
    <section id="por-que" className="bg-sky px-4 py-20 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          eyebrow="¿Por qué somos diferentes?"
          title={
            <>
              El único inglés que mejora{" "}
              <span className="text-flag">es el que usas.</span>
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <article
                key={c.title}
                className="flex flex-col gap-4 rounded-2xl border-4 border-navy bg-card p-7 shadow-[6px_6px_0_0_var(--navy)]"
              >
                <span
                  className={`flex size-14 items-center justify-center rounded-xl text-primary-foreground ${c.tile}`}
                >
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-3xl leading-none font-extrabold text-navy uppercase">
                  {c.title}
                </h3>
                <p className="text-base leading-relaxed text-navy/80">
                  {c.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
