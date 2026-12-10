import { Check, MessageCircle, Banknote, ArrowRight } from "lucide-react";
import { whatsappHref } from "@/shared/seo/business";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const plans = [
  {
    name: "1 clase",
    price: "$50",
    unit: "MXN / hora",
    blurb: "Para probar o practicar algo puntual.",
    features: [
      "Clase 1 a 1 por WhatsApp",
      "Material adaptado a tu nivel",
      "Niños y adultos",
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
    <section className="bg-[#0d1425] px-6 py-28" id="precios">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <p
            className="mb-4 text-[11px] font-medium tracking-[0.3em] text-blue-400 uppercase"
            style={font}
          >
            Precios
          </p>
          <h2
            className="text-3xl font-bold text-white md:text-4xl"
            style={font}
          >
            $50 MXN por hora.
            <br />
            <span className="text-blue-400">Siempre.</span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/40"
            style={font}
          >
            Sin inscripción, sin mensualidad y sin letras chiquitas. Compras 1
            clase o un paquete de 10.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
                plan.highlight
                  ? "border-emerald-400/30 bg-emerald-500/[0.07]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            >
              {plan.highlight && (
                <span
                  className="absolute -top-3 left-7 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase"
                  style={font}
                >
                  Más popular
                </span>
              )}
              <p className="text-sm font-semibold text-white/70" style={font}>
                {plan.name}
              </p>
              <p className="mt-3 flex items-baseline gap-2" style={font}>
                <span className="text-4xl font-bold text-white">
                  {plan.price}
                </span>
                <span className="text-xs font-medium text-white/40">
                  {plan.unit}
                </span>
              </p>
              <p
                className="mt-2 text-sm leading-relaxed text-white/45"
                style={font}
              >
                {plan.blurb}
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-sm text-white/60"
                    style={font}
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                      <Check className="size-3 text-emerald-400" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mx-auto mt-8 flex max-w-3xl flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:flex-row sm:items-center"
          style={font}
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10">
            <Banknote className="size-5 text-amber-300" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">
              Pagas por OXXO o transferencia bancaria
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/45">
              No hay pagos en línea en el sitio. Acordamos todo por WhatsApp y
              pagas antes de tu primera clase.
            </p>
          </div>
          <a
            href={whatsappHref(
              "Hola, quiero saber más sobre las clases y precios."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] hover:bg-emerald-400"
          >
            <MessageCircle className="size-4" />
            Preguntar
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
