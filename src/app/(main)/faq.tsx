const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const faqs = [
  { q: "¿Estas clases son para principiantes?", a: "Están pensadas para personas que ya estudiaron algo de inglés y quieren comprender mejor y hablar con naturalidad. No son un curso para empezar desde cero." },
  { q: "¿Cómo es la sesión introductoria?", a: "Es una sesión individual de 30 minutos, gratis y una sola vez por estudiante. Así puedes conocer el método antes de decidir si quieres continuar." },
  { q: "¿Cuánto cuestan las sesiones regulares?", a: "Cada sesión individual dura una hora y cuesta $50 pesos." },
  { q: "¿Dónde se toman las clases?", a: "Son en línea por WhatsApp. Puedes conectarte desde cualquier lugar de México, con tu teléfono o laptop y una conexión a internet." },
  { q: "¿Qué hacemos durante una clase?", a: "Lees historias breves en voz alta. Después trabajamos pronunciación, vocabulario y conexiones entre inglés y español, y conversamos sobre el texto con preguntas de comprensión." },
  { q: "¿Las historias se adaptan a mis intereses?", a: "Sí. Además de experiencias cotidianas, las lecturas pueden relacionarse con tu profesión, estudios y metas personales." },
];

export default function Faq() {
  return (
    <section className="border-t border-white/[0.05] bg-[#0d1425] px-6 py-28" id="preguntas">
      <div className="mx-auto max-w-3xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-[11px] font-medium tracking-[0.3em] text-blue-400 uppercase" style={font}>Preguntas frecuentes</p>
          <h2 className="text-3xl font-bold text-white md:text-4xl" style={font}>Lo que quieres saber</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => <details key={f.q} className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors open:border-blue-500/20">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-white" style={font}>{f.q}<span className="ml-4 text-blue-400 transition-transform duration-300 group-open:rotate-45">+</span></summary>
            <p className="mt-3 text-sm leading-relaxed text-white/50" style={font}>{f.a}</p>
          </details>)}
        </div>
      </div>
    </section>
  );
}
