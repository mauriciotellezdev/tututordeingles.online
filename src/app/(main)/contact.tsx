import { PHONE_NUMBER } from "@/shared/seo/business";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

export default function Contact() {
  const displayPhone = PHONE_NUMBER
    ? `+${PHONE_NUMBER}`
    : "WhatsApp disponible próximamente";
  const message = encodeURIComponent(
    "Hola, quiero solicitar mi sesión introductoria gratis de 30 minutos para conocer el método de lectura y conversación en inglés."
  );

  return (
    <section id="contacto" className="border-t border-white/[0.05] bg-[#0d1425] px-6 py-24">
      <div className="mx-auto max-w-3xl rounded-3xl border border-emerald-500/20 bg-emerald-500/[0.04] p-8 text-center md:p-12">
        <p className="mb-4 text-[11px] font-medium tracking-[0.3em] text-emerald-300 uppercase" style={font}>Empieza por conocernos</p>
        <h2 className="text-3xl font-bold text-white md:text-4xl" style={font}>Solicita tu sesión introductoria gratis</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/55" style={font}>Tu primera sesión dura 30 minutos y es gratis, una vez por estudiante. Escríbeme por WhatsApp para conocer el método y acordar cómo empezar. Las sesiones regulares duran una hora y cuestan $50 pesos.</p>
        {PHONE_NUMBER && <>
          <p className="mt-7 text-2xl font-semibold text-white" style={font}>{displayPhone}</p>
          <a href={`https://wa.me/${PHONE_NUMBER}?text=${message}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-full bg-emerald-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-emerald-400" style={font}>Solicitar por WhatsApp</a>
        </>}
        <p className="mt-5 text-xs text-white/35" style={font}>La clase es en línea por WhatsApp. Puedes conectarte desde tu teléfono o laptop, desde cualquier lugar con internet.</p>
      </div>
    </section>
  );
}
