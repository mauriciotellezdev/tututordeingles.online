import { Check } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { WhatsAppButton } from "./ui/whatsapp-button";

const highlights = [
  "Instructor estadounidense, inglés nativo",
  "Clases 1 a 1 para niños, adolescentes y adultos",
  "Sin libros aburridos ni exámenes de admisión",
  "Todo por WhatsApp, en el horario que acordemos",
];

export default function AboutTutor() {
  return (
    <section id="nosotros" className="bg-background px-4 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-7">
          <SectionHeading
            align="left"
            eyebrow="Tu tutor"
            title={
              <>
                Un instructor real,{" "}
                <span className="text-flag">no un salón de clases.</span>
              </>
            }
          />
          <p className="text-lg leading-relaxed text-navy/80">
            Clases de inglés individuales por WhatsApp para niños, jóvenes y
            adultos. Nada de exámenes ni libros de texto: conversamos, leemos,
            jugamos y practicamos justo lo que necesitas.
          </p>
          <p className="text-lg leading-relaxed text-navy/80">
            Un instructor estadounidense adapta cada sesión a tu edad y tu
            nivel, para que pierdas el miedo a hablar en un ambiente relajado.
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="flex rotate-1 flex-col gap-7 rounded-3xl border-4 border-card bg-flag p-8 text-primary-foreground shadow-2xl">
            <ul className="flex flex-col gap-4">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-heading text-2xl leading-tight font-bold"
                >
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-sun text-navy">
                    <Check className="size-4 stroke-[3.5]" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <WhatsAppButton
              message="Hola, quiero agendar una clase de inglés."
              className="w-full"
            >
              Escríbeme
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
