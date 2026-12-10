import { Plus } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { WhatsAppButton } from "./ui/whatsapp-button";

const faqs = [
  {
    q: "¿Necesito saber inglés?",
    a: "No. Atiendo todos los niveles, desde principiantes. La clase se adapta a tu nivel para que empieces desde el primer día.",
  },
  {
    q: "¿Las clases son en grupo?",
    a: "No. Todas las clases son 1 a 1: para ti o para tu hijo, con toda la atención del instructor.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "$50 MXN por hora, parejo. Puedes tomar 1 clase o un paquete de 10.",
  },
  {
    q: "¿Cómo se paga?",
    a: "Por OXXO o transferencia bancaria. No hay pagos en línea en el sitio: lo acordamos por WhatsApp y pagas antes de tu primera clase.",
  },
  {
    q: "¿Dónde son las clases?",
    a: "Por WhatsApp. Tomas la clase desde tu laptop o tu celular, sin traslados ni salones.",
  },
  {
    q: "¿Atiendes niños?",
    a: "Sí. Doy clases a niños de todas las edades, con material adaptado a su edad y su nivel: lectura, vocabulario, sintaxis, juegos y cuentos.",
  },
  {
    q: "¿Cómo empiezo?",
    a: "Escríbeme por WhatsApp. Me cuentas tu nombre, tu edad (o la de tu hijo) y qué quieres practicar, y agendamos tu primera clase.",
  },
];

export default function Faq() {
  return (
    <section id="preguntas" className="bg-sky px-4 py-20 sm:py-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-12">
        <SectionHeading eyebrow="Preguntas frecuentes" title="Lo que quieres saber" />
        <div className="flex flex-col gap-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border-4 border-navy bg-card open:shadow-[5px_5px_0_0_var(--navy)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-heading text-2xl font-bold text-navy [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-flag text-primary-foreground transition-transform duration-200 group-open:rotate-45">
                  <Plus className="size-5 stroke-[3]" aria-hidden="true" />
                </span>
              </summary>
              <p className="px-6 pb-5 text-base leading-relaxed text-navy/80">
                {f.a}
              </p>
            </details>
          ))}
        </div>
        <div className="flex justify-center">
          <WhatsAppButton message="Hola, tengo una pregunta sobre las clases.">
            Preguntar por WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
