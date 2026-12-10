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
      className="border-t border-slate-200/80 bg-[#F0F5FC] px-6 py-24"
      id="precios"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-xs font-extrabold tracking-[0.22em] text-[#D61F2C] uppercase"
            style={font}
          >
            Precios claros
          </p>
          <h2
            className="text-3xl font-black text-[#0B2866] md:text-4xl"
            style={font}
          >
            Solo{" "}
            <span className="inline-block rounded-xl bg-[#D61F2C] px-3 py-0.5 text-[#FACC15]">
              $50 pesos
            </span>{" "}
            por hora.
            <br />
            <span>Siempre.</span>
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed font-medium text-slate-600"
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
              className={`relative rounded-3xl border-2 p-8 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                p.highlight
                  ? "border-[#0B2866] bg-[#0B2866] text-white"
                  : "border-slate-200 bg-white text-[#0B2866]"
              }`}
            >
              {p.highlight && (
                <span
                  className="absolute -top-3.5 right-6 rounded-full bg-[#FACC15] px-4 py-1 text-xs font-black tracking-wider text-[#0B2866] uppercase shadow-sm"
                  style={font}
                >
                  Más elegido
                </span>
              )}
              <p
                className={`text-xs font-extrabold tracking-[0.2em] uppercase ${
                  p.highlight ? "text-[#FACC15]" : "text-[#D61F2C]"
                }`}
                style={font}
              >
                {p.name}
              </p>
              <div className="mt-4 flex items-baseline gap-2" style={font}>
                <span
                  className={`text-5xl font-black ${
                    p.highlight ? "text-[#FACC15]" : "text-[#0B2866]"
                  }`}
                >
                  {p.price}
                </span>
                <span
                  className={`text-sm font-semibold ${
                    p.highlight ? "text-blue-100/80" : "text-slate-500"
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
                    className={`flex items-center gap-3 text-sm font-medium ${
                      p.highlight ? "text-white" : "text-slate-700"
                    }`}
                    style={font}
                  >
                    <span
                      className={`flex size-5 shrink-0 items-center justify-center rounded-full ${
                        p.highlight
                          ? "bg-[#16A34A] text-white"
                          : "bg-[#16A34A]/15 text-[#16A34A]"
                      }`}
                    >
                      <Check className="size-3 stroke-[3]" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mx-auto mt-8 flex max-w-3xl flex-col items-start gap-4 rounded-2xl border-2 border-[#0B2866]/15 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
          style={font}
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#D61F2C]/10">
            <Banknote className="size-6 text-[#D61F2C]" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-extrabold text-[#0B2866]">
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
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-extrabold text-white shadow-md transition-all hover:scale-[1.03] hover:bg-[#15803D]"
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
