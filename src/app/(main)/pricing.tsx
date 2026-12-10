import { Check, Banknote } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./ui/section-heading";
import { WhatsAppButton } from "./ui/whatsapp-button";

const plans = [
  {
    name: "1 clase",
    price: "$50",
    unit: "MXN / hora",
    blurb: "Para probar o practicar algo puntual.",
    features: [
      "Clase 1 a 1 por WhatsApp",
      "Material adaptado a tu nivel",
      "Niños, adolescentes y adultos",
    ],
    highlight: false,
  },
  {
    name: "Paquete de 10",
    price: "$500",
    unit: "MXN · 10 horas",
    blurb: "Para avanzar en serio, con el mismo precio por hora.",
    features: [
      "10 horas de clase 1 a 1",
      "Eliges los temas que quieras",
      "Agendas a tu ritmo",
    ],
    highlight: true,
  },
];

export default function Pricing() {
  return (
    <section id="precios" className="bg-sky px-4 py-20 sm:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-14">
        <SectionHeading
          eyebrow="Precios"
          title={
            <>
              <span className="text-flag">$50 MXN</span> por hora. Siempre.
            </>
          }
          description="Sin inscripción, sin mensualidad y sin letras chiquitas. Compras 1 clase o un paquete de 10."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {plans.map((p) => (
            <article
              key={p.name}
              className={cn(
                "relative flex flex-col gap-5 rounded-3xl border-4 border-navy p-8 shadow-[8px_8px_0_0_var(--navy)]",
                p.highlight
                  ? "bg-navy text-primary-foreground shadow-[8px_8px_0_0_var(--flag)]"
                  : "bg-card text-navy"
              )}
            >
              {p.highlight ? (
                <span className="absolute -top-5 right-6 rotate-3 rounded-lg border-4 border-card bg-flag px-4 py-1 font-heading text-xl font-black text-primary-foreground uppercase italic">
                  Más elegido
                </span>
              ) : null}
              <h3 className="font-heading text-2xl font-extrabold uppercase">
                {p.name}
              </h3>
              <p className="flex items-baseline gap-3 font-heading">
                <span
                  className={cn(
                    "text-8xl leading-none font-black",
                    p.highlight ? "text-sun" : "text-navy"
                  )}
                >
                  {p.price}
                </span>
                <span className="text-xl font-bold opacity-80">{p.unit}</span>
              </p>
              <p className="text-base leading-relaxed opacity-85">{p.blurb}</p>
              <ul className="flex flex-col gap-3">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-base font-semibold"
                  >
                    <span
                      className={cn(
                        "flex size-6 shrink-0 items-center justify-center rounded-full",
                        p.highlight
                          ? "bg-sun text-navy"
                          : "bg-navy text-primary-foreground"
                      )}
                    >
                      <Check className="size-4 stroke-[3.5]" aria-hidden="true" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-5 rounded-2xl border-2 border-dashed border-navy/40 bg-card p-6 sm:flex-row sm:items-center">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-sun text-navy">
            <Banknote className="size-7" aria-hidden="true" />
          </span>
          <div className="flex flex-1 flex-col gap-1">
            <p className="font-heading text-2xl font-extrabold text-navy uppercase">
              Pagas por OXXO o transferencia
            </p>
            <p className="text-base leading-relaxed text-navy/75">
              No hay pagos en línea en el sitio. Acordamos todo por WhatsApp y
              pagas antes de tu primera clase.
            </p>
          </div>
          <WhatsAppButton
            message="Hola, quiero saber más sobre las clases y precios."
            className="shrink-0"
          >
            Preguntar
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
