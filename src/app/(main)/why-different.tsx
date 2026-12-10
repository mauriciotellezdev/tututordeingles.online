import { MessageCircle, UserRound, Smartphone } from "lucide-react";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const cards = [
  {
    icon: MessageCircle,
    accent: "text-[#C81D25]",
    ring: "bg-rose-50",
    title: "Habla desde el primer día",
    body: "Las escuelas se enfocan en la gramática. Nosotros nos enfocamos en la confianza y la conversación. Menos teoría, más hablar.",
  },
  {
    icon: UserRound,
    accent: "text-[#0E295C]",
    ring: "bg-blue-50",
    title: "Clases 100% 1 a 1",
    body: "No hay grupos. Toda la atención es para ti o para tu hijo: el ritmo, los temas y el nivel se ajustan en cada clase.",
  },
  {
    icon: Smartphone,
    accent: "text-[#16A34A]",
    ring: "bg-emerald-50",
    title: "Por WhatsApp, donde estés",
    body: "Tomas tus clases por WhatsApp desde tu laptop o celular. Sin salones, sin traslados y sin instalar nada.",
  },
];

export default function WhyDifferent() {
  return (
    <section
      className="border-t border-slate-200/70 bg-[#F8FAFC] px-6 py-24"
      id="por-que"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C81D25] uppercase"
            style={font}
          >
            ¿Por qué somos diferentes?
          </p>
          <h2
            className="text-3xl font-extrabold tracking-tight text-[#0E295C] md:text-4xl"
            style={font}
          >
            El único inglés que mejora
            <br />
            <span className="text-[#C81D25]">es el que usas.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <span
                  className={`mb-5 flex size-11 items-center justify-center rounded-xl ${c.ring}`}
                >
                  <Icon className={`size-5 ${c.accent}`} />
                </span>
                <h3
                  className="mb-2 text-lg font-bold text-[#0E295C]"
                  style={font}
                >
                  {c.title}
                </h3>
                <p
                  className="text-sm leading-relaxed text-slate-600"
                  style={font}
                >
                  {c.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
