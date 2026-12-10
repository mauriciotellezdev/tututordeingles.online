"use client";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const steps = [
  {
    number: "01",
    title: "Escríbeme por WhatsApp",
    description:
      "Cuéntame tu nombre, tu edad (o la de tu hijo) y qué quieres lograr. Sin formularios ni cuentas.",
    badge: "bg-[#0B2866] text-white",
    card: "border-[#0B2866]/15 bg-[#F8FAFF]",
    titleColor: "text-[#0B2866]",
  },
  {
    number: "02",
    title: "Platicamos de tu nivel",
    description:
      "Te hago unas preguntas rápidas por chat para saber de dónde partimos y qué necesitas practicar.",
    badge: "bg-[#D61F2C] text-white",
    card: "border-[#D61F2C]/20 bg-[#FFF7F7]",
    titleColor: "text-[#D61F2C]",
  },
  {
    number: "03",
    title: "Elige 1 clase o 10",
    description:
      "$50 MXN por hora, parejo. Empieza con una clase o toma un paquete de 10 para avanzar más rápido.",
    badge: "bg-[#FACC15] text-[#0B2866]",
    card: "border-amber-300/60 bg-[#FFFDF0]",
    titleColor: "text-[#0B2866]",
  },
  {
    number: "04",
    title: "Paga y agenda",
    description:
      "Paga por OXXO o transferencia bancaria. Confirmamos horario y tu primera clase es por WhatsApp.",
    badge: "bg-[#16A34A] text-white",
    card: "border-[#16A34A]/25 bg-[#F3FDF6]",
    titleColor: "text-[#15803D]",
  },
];

export default function HowItWorks() {
  return (
    <section
      className="border-t border-slate-200/80 bg-white px-6 py-24"
      id="como-funciona"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-xs font-extrabold tracking-[0.22em] text-[#D61F2C] uppercase"
            style={font}
          >
            Cómo funciona
          </p>
          <h2
            className="text-3xl font-black text-[#0B2866] md:text-4xl"
            style={font}
          >
            De un mensaje a hablar inglés
            <br />
            en cuatro pasos
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed font-medium text-slate-600"
            style={font}
          >
            Sin formularios ni exámenes de admisión. Todo se coordina por
            WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className={`rounded-2xl border-2 p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md ${step.card}`}
            >
              <span
                className={`inline-flex rounded-lg px-2.5 py-1 font-mono text-xs font-black tracking-wider ${step.badge}`}
              >
                PASO {step.number}
              </span>
              <h3
                className={`mt-4 mb-2 text-base font-extrabold ${step.titleColor}`}
                style={font}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed text-slate-600"
                style={font}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
