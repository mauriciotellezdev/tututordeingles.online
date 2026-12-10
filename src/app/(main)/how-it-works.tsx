"use client";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const steps = [
  {
    number: "01",
    title: "Escríbeme por WhatsApp",
    description:
      "Cuéntame tu nombre, tu edad (o la de tu hijo) y qué quieres lograr. Sin formularios ni cuentas.",
  },
  {
    number: "02",
    title: "Platicamos de tu nivel",
    description:
      "Te hago unas preguntas rápidas por chat para saber de dónde partimos y qué necesitas practicar.",
  },
  {
    number: "03",
    title: "Elige 1 clase o 10",
    description:
      "$50 MXN por hora, parejo. Empieza con una clase o toma un paquete de 10 para avanzar más rápido.",
  },
  {
    number: "04",
    title: "Paga y agenda",
    description:
      "Paga por OXXO o transferencia bancaria. Confirmamos horario y tu primera clase es por WhatsApp.",
  },
];

export default function HowItWorks() {
  return (
    <section
      className="border-t border-slate-200/70 bg-white px-6 py-24"
      id="como-funciona"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C81D25] uppercase"
            style={font}
          >
            Cómo funciona
          </p>
          <h2
            className="text-3xl font-extrabold tracking-tight text-[#0E295C] md:text-4xl"
            style={font}
          >
            De un mensaje a hablar inglés
            <br />
            en cuatro pasos
          </h2>
          <p
            className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600"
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
              className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md"
            >
              <span className="inline-flex rounded-full bg-[#0E295C]/8 px-3 py-1 font-mono text-xs font-bold text-[#0E295C]">
                {step.number}
              </span>
              <h3
                className="mt-4 mb-2 text-base font-bold text-[#0E295C]"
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
