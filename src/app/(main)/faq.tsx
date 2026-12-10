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
      className="border-t border-white/[0.05] bg-[#0d1425] px-6 py-28"
      id="preguntas"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-14 text-center">
          <p
            className="mb-4 text-[11px] font-medium tracking-[0.3em] text-blue-400 uppercase"
            style={font}
          >
            Preguntas frecuentes
          </p>
          <h2
            className="text-3xl font-bold text-white md:text-4xl"
            style={font}
          >
            Lo que quieres saber
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors open:border-blue-500/20"
            >
              <summary
                className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-white"
                style={font}
              >
                {f.q}
                <span className="ml-4 text-blue-400 transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p
                className="mt-3 text-sm leading-relaxed text-white/50"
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
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-[1.02] hover:bg-emerald-400"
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
