import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/shared/seo/business";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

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
    <section
      className="border-t border-slate-200/80 bg-[#F0F5FC] px-6 py-24"
      id="preguntas"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <p
            className="mb-3 text-xs font-extrabold tracking-[0.22em] text-[#D61F2C] uppercase"
            style={font}
          >
            Preguntas frecuentes
          </p>
          <h2
            className="text-3xl font-black text-[#0B2866] md:text-4xl"
            style={font}
          >
            Lo que quieres saber
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors open:border-[#0B2866]/35"
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between text-sm font-extrabold text-[#0B2866]"
                style={font}
              >
                {f.q}
                <span className="ml-4 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#0B2866]/8 text-base font-black text-[#D61F2C] transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p
                className="mt-3 text-sm leading-relaxed text-slate-600"
                style={font}
              >
                {f.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={whatsappHref("Hola, tengo una pregunta sobre las clases.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-8 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#16A34A]/25 transition-all duration-200 hover:scale-[1.03] hover:bg-[#15803D]"
            style={font}
          >
            <MessageCircle className="size-4" />
            Preguntar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
