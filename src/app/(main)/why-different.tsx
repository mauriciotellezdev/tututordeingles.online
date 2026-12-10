import { MessageCircle, UserRound, Smartphone } from "lucide-react";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const cards = [
  {
    icon: MessageCircle,
    accent: "text-[#D61F2C]",
    ring: "bg-[#D61F2C]/10 border-[#D61F2C]/25",
    topBar: "bg-[#D61F2C]",
    title: "Habla desde el primer día",
    body: "Las escuelas se enfocan en la gramática. Nosotros nos enfocamos en la confianza y la conversación. Menos teoría, más hablar.",
  },
  {
    icon: UserRound,
    accent: "text-[#0B2866]",
    ring: "bg-[#0B2866]/10 border-[#0B2866]/20",
    topBar: "bg-[#0B2866]",
    title: "Clases 100% 1 a 1",
    body: "No hay grupos. Toda la atención es para ti o para tu hijo: el ritmo, los temas y el nivel se ajustan en cada clase.",
  },
  {
    icon: Smartphone,
    accent: "text-[#16A34A]",
    ring: "bg-[#16A34A]/10 border-[#16A34A]/25",
    topBar: "bg-[#16A34A]",
    title: "Por WhatsApp, donde estés",
    body: "Tomas tus clases por WhatsApp desde tu laptop o celular. Sin salones, sin traslados y sin instalar nada.",
  },
];

export default function WhyDifferent() {
  return (
    <section
      className="border-t border-slate-200/80 bg-[#F0F5FC] px-6 py-24"
      id="por-que"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p
            className="mb-3 text-xs font-extrabold tracking-[0.22em] text-[#D61F2C] uppercase"
            style={font}
          >
            ¿Por qué somos diferentes?
          </p>
          <h2
            className="text-3xl font-black text-[#0B2866] md:text-4xl"
            style={font}
          >
            El único inglés que mejora
            <br />
            <span className="text-[#D61F2C]">es el que usas.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <span
                  className={`absolute inset-x-0 top-0 h-1.5 ${c.topBar}`}
                />
                <span
                  className={`mb-5 flex size-12 items-center justify-center rounded-xl border ${c.ring}`}
                >
                  <Icon className={`size-5 ${c.accent}`} />
                </span>
                <h3
                  className="mb-2 text-lg font-extrabold text-[#0B2866]"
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
