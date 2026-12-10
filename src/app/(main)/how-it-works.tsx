import { SectionHeading } from "./ui/section-heading";
import { WhatsAppButton } from "./ui/whatsapp-button";

const steps = [
  {
    title: "Escríbeme por WhatsApp",
    description:
      "Cuéntame tu nombre, tu edad (o la de tu hijo) y qué quieres lograr. Sin formularios ni cuentas.",
  },
  {
    title: "Platicamos de tu nivel",
    description:
      "Te hago unas preguntas rápidas por chat para saber de dónde partimos y qué necesitas practicar.",
  },
  {
    title: "Elige 1 clase o 10",
    description:
      "$50 MXN por hora, parejo. Empieza con una clase o toma un paquete de 10 para avanzar más rápido.",
  },
  {
    title: "Paga y agenda",
    description:
      "Paga por OXXO o transferencia bancaria. Confirmamos horario y tu primera clase es por WhatsApp.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative bg-navy px-4 py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="flag-stripes absolute inset-x-0 top-0 h-3"
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          tone="dark"
          eyebrow="Cómo funciona"
          title={
            <>
              De un mensaje a hablar inglés{" "}
              <span className="text-sun">en cuatro pasos</span>
            </>
          }
          description="Sin formularios ni exámenes de admisión. Todo se coordina por WhatsApp."
        />
        <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 rounded-2xl border-4 border-card bg-card p-6 text-navy"
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-flag font-heading text-3xl font-black text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="font-heading text-2xl leading-none font-extrabold uppercase">
                {step.title}
              </h3>
              <p className="text-base leading-relaxed text-navy/80">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
        <div className="flex justify-center">
          <WhatsAppButton message="Hola, me interesa tomar clases de inglés por WhatsApp.">
            Empezar ahora
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
