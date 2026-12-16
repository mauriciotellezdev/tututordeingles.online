const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const steps = [
  {
    number: "01",
    title: "Conéctate por WhatsApp",
    description:
      "Toma tu sesión individual desde cualquier lugar con internet, usando tu teléfono o laptop. No necesitas trasladarte.",
  },
  {
    number: "02",
    title: "Lees la historia",
    description:
      "Lees en voz alta una historia breve sobre una experiencia cotidiana o relacionada con tus metas. Yo escucho y anoto dónde podemos trabajar la pronunciación.",
  },
  {
    number: "03",
    title: "Pulimos tu inglés",
    description:
      "Al terminar, repasamos pronunciación y expresiones naturales. Después exploramos vocabulario nuevo, sus raíces latinas y su conexión con palabras que ya conoces en español.",
  },
  {
    number: "04",
    title: "Comprueba lo que entendiste",
    description:
      "Conversamos sobre la historia con preguntas de comprensión. Respondes en inglés y usamos tus propias palabras.",
  },
  {
    number: "05",
    title: "Avanza con cada sesión",
    description:
      "Cada lectura conecta con lo que ya aprendiste. Las historias pueden reflejar tu trabajo, tus estudios, viajes y las experiencias que quieres vivir.",
  },
  {
    number: "06",
    title: "Prueba antes de continuar",
    description:
      "Tu primera sesión introductoria dura 30 minutos y es gratis. Puedes conocer el método antes de programar más sesiones. Una por estudiante.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#0d1425] px-6 py-28" id="como-funciona">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p
            className="mb-4 text-[11px] font-medium tracking-[0.3em] text-blue-400 uppercase"
            style={font}
          >
            Un método hecho para hablar con naturalidad
          </p>
          <h2
            className="text-3xl font-bold text-white md:text-4xl"
            style={font}
          >
            Lee, comprende y haz tuyo
            <br />
            el inglés que necesitas
          </h2>
          <p
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/50"
            style={font}
          >
            Práctica individual para quienes ya estudiaron inglés y quieren
            convertir ese conocimiento en comprensión, fluidez y una voz más
            natural.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-6 transition-transform hover:-translate-y-1"
            >
              <span className="font-mono text-[11px] font-bold tracking-widest text-blue-400">
                {step.number}
              </span>
              <h3
                className="mt-3 mb-2 text-sm font-semibold text-white"
                style={font}
              >
                {step.title}
              </h3>
              <p className="text-xs leading-relaxed text-white/50" style={font}>
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
