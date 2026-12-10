import Image from "next/image";
import { cn } from "@/lib/utils";

const audiences = [
  {
    title: "Adolescentes",
    body: "Mejora tus calificaciones y prepárate para el futuro.",
    tone: "bg-navy",
  },
  {
    title: "Niños y Padres de Familia",
    body: "Aprende jugando y con confianza desde el primer día.",
    tone: "bg-flag",
  },
  {
    title: "Universitarios y Profesionistas",
    body: "Avanza en tu carrera y abre nuevas oportunidades.",
    tone: "bg-navy",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky pt-16">
      <div className="relative">
        <Image
          src="/images/hero-estudiantes.png"
          alt="Una adolescente, un niño y un joven profesionista sonriendo con libros de inglés en la plaza principal frente a la iglesia"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_75%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-sky via-sky/80 to-transparent"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pt-8 pb-64 text-center sm:pt-12 sm:pb-80 lg:pb-96">
          <h1 className="font-heading leading-[0.82] font-black text-navy uppercase">
            <span className="poster-outline block text-5xl sm:text-7xl lg:text-8xl">
              Clases de
            </span>
            <span className="poster-outline block text-[5.5rem] sm:text-[9rem] lg:text-[11.5rem]">
              Inglés
            </span>
          </h1>

          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 font-heading text-3xl font-extrabold text-navy italic sm:text-5xl">
            <span>Aprende</span>
            <span aria-hidden="true" className="text-flag">
              {"•"}
            </span>
            <span>Practica</span>
            <span aria-hidden="true" className="text-flag">
              {"•"}
            </span>
            <span>Habla</span>
          </p>
          <span
            aria-hidden="true"
            className="mt-2 h-2 w-56 -rotate-1 rounded-full bg-flag sm:w-96"
          />

          <p className="mt-5 -rotate-3 rounded-full bg-card px-5 py-1.5 font-heading text-lg font-bold text-navy italic shadow-md sm:text-2xl">
            En San Sebastián Zinacatepec
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-28 max-w-6xl px-4 pb-4 sm:-mt-24">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {audiences.map((item) => (
            <li
              key={item.title}
              className={cn(
                "flex flex-col items-center gap-3 rounded-2xl border-4 border-card px-5 py-5 text-center text-primary-foreground shadow-xl",
                item.tone
              )}
            >
              <h2 className="font-heading text-2xl leading-none font-extrabold text-balance uppercase sm:text-[1.65rem]">
                {item.title}
              </h2>
              <span
                aria-hidden="true"
                className="h-1.5 w-3/4 -skew-x-12 rounded-full bg-sun"
              />
              <p className="text-base leading-snug font-semibold text-pretty">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
