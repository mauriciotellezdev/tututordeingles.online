const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

export default function LessonSample() {
  return (
    <section
      className="border-t border-white/[0.05] bg-[#0a0a0a] px-6 py-28"
      id="muestra"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p
            className="mb-4 text-[11px] font-medium tracking-[0.3em] text-blue-400 uppercase"
            style={font}
          >
            Así se ve una lectura
          </p>
          <h2
            className="text-3xl font-bold text-white md:text-4xl"
            style={font}
          >
            Una historia breve.
            <br />
            <span className="text-blue-400">Inglés para la vida real.</span>
          </h2>
          <p
            className="mt-4 text-sm leading-relaxed text-white/50"
            style={font}
          >
            Este ejemplo está inspirado en las lecturas de experiencias
            cotidianas que usamos en clase. Primero lees la historia completa;
            después trabajamos pronunciación, vocabulario y comprensión.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-2xl border border-white/10 bg-[#0f1729] p-7 md:p-9">
            <p
              className="mb-4 text-xs font-semibold tracking-widest text-blue-300 uppercase"
              style={font}
            >
              Lectura · En la cafetería
            </p>
            <div
              className="space-y-4 text-base leading-relaxed text-white/80"
              style={font}
            >
              <p>
                On Saturday morning, Emma meets her friend at a small coffee
                shop. They find a table by the window.
              </p>
              <p>
                Emma orders a tea and a sandwich. Her friend asks the server for
                a glass of water. They talk about work and their plans for the
                weekend.
              </p>
              <p>
                Before they leave, Emma pays for her food and thanks the server.
                She enjoyed the quiet morning with her friend.
              </p>
            </div>
            <p
              className="mt-7 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/40"
              style={font}
            >
              Durante tu lectura, escucho con atención y anoto palabras o
              sonidos para revisar contigo al terminar.
            </p>
          </article>
          <div className="space-y-5">
            <article className="rounded-2xl border border-blue-500/20 bg-blue-500/[0.06] p-6">
              <p
                className="mb-4 text-xs font-semibold tracking-widest text-blue-300 uppercase"
                style={font}
              >
                Vocabulario y conexiones
              </p>
              <ul className="space-y-3 text-sm text-white/70" style={font}>
                <li>
                  <strong className="text-white">Saturday</strong> · sábado —
                  palabra de origen inglés antiguo.
                </li>
                <li>
                  <strong className="text-white">plans</strong> · planes — del
                  latín <em>planus</em>; comparte raíz con «plano».
                </li>
                <li>
                  <strong className="text-white">server</strong> · mesero/a — de{" "}
                  <em>serve</em>, relacionada con el latín <em>servire</em> y
                  «servir».
                </li>
                <li>
                  <strong className="text-white">quiet</strong> · tranquilo/a —
                  útil para describir un lugar o momento.
                </li>
              </ul>
              <p
                className="mt-4 text-xs leading-relaxed text-white/40"
                style={font}
              >
                Las conexiones se explican cuando son correctas; no todas las
                palabras comparten una raíz latina.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p
                className="mb-4 text-xs font-semibold tracking-widest text-emerald-300 uppercase"
                style={font}
              >
                Comprensión
              </p>
              <ol
                className="list-inside list-decimal space-y-2 text-sm text-white/65"
                style={font}
              >
                <li>When does Emma meet her friend?</li>
                <li>What does Emma order?</li>
                <li>What do they talk about?</li>
                <li>Why does Emma enjoy the morning?</li>
              </ol>
            </article>
          </div>
        </div>
        <p className="mt-8 text-center text-sm text-white/45" style={font}>
          Las historias pueden adaptarse a tu profesión, tus estudios y tus
          metas: salud, trabajo, viajes y mucho más.
        </p>
        <div className="mt-7 text-center">
          <a href="#contacto" className="inline-flex rounded-full bg-emerald-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-emerald-400" style={font}>
            Prueba el método: solicita tu intro gratis
          </a>
        </div>
      </div>
    </section>
  );
}
