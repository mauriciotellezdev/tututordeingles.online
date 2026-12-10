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
    <section
      className="border-t border-slate-200/70 bg-white px-6 py-24"
      id="precios"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C81D25] uppercase"
            style={font}
          >
            Precios
          </p>
          <h2
            className="text-3xl font-extrabold tracking-tight text-[#0E295C] md:text-4xl"
            style={font}
          >
            <span className="text-[#C81D25]">$50 MXN</span> por hora. Siempre.
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600"
            style={font}
          >
            Sin inscripción, sin mensualidad y sin letras chiquitas. Compras 1
            clase o un paquete de 10.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-3xl border p-8 transition-all duration-200 hover:-translate-y-0.5 ${
                p.highlight
                  ? "border-[#0E295C] bg-[#0E295C] text-white shadow-xl shadow-[#0E295C]/15"
                  : "border-slate-200/90 bg-[#F8FAFC] text-[#0E295C] shadow-xs"
              }`}
            >
              {p.highlight && (
                <span
                  className="absolute -top-3 right-6 rounded-full bg-[#C81D25] px-3.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-xs"
                  style={font}
                >
                  Más elegido
                </span>
              )}
              <p
                className={`text-xs font-bold tracking-[0.18em] uppercase ${
                  p.highlight ? "text-blue-200" : "text-slate-500"
                }`}
                style={font}
              >
                {p.name}
              </p>
              <div className="mt-4 flex items-baseline gap-2" style={font}>
                <span
                  className={`text-5xl font-extrabold tracking-tight ${
                    p.highlight ? "text-white" : "text-[#0E295C]"
                  }`}
                >
                  {p.price}
                </span>
                <span
                  className={`text-sm font-medium ${
                    p.highlight ? "text-blue-200" : "text-slate-500"
                  }`}
                >
                  {p.unit}
                </span>
              </div>
              <p
                className={`mt-3 text-sm ${
                  p.highlight ? "text-blue-100/85" : "text-slate-600"
                }`}
                style={font}
              >
                {p.blurb}
              </p>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-center gap-3 text-sm ${
                      p.highlight ? "text-white/95" : "text-slate-700"
                    }`}
                    style={font}
                  >
                    <span
                      className={`flex size-5 shrink-0 items-center justify-center rounded-full ${
                        p.highlight
                          ? "bg-white/15 text-emerald-300"
                          : "bg-emerald-100 text-[#16A34A]"
                      }`}
                    >
                      <Check className="size-3 stroke-[2.75]" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mx-auto mt-8 flex max-w-3xl flex-col items-start gap-4 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 sm:flex-row sm:items-center"
          style={font}
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Banknote className="size-5" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold text-[#0E295C]">
              Pagas por OXXO o transferencia bancaria
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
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
