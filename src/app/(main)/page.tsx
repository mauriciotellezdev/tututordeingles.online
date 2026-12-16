import { PHONE_NUMBER } from "@/shared/seo/business";
import { LocalBusinessJsonLd } from "@/shared/seo/local-business-jsonld";
import Image from "next/image";
import SalesStickyCTA from "./sales-sticky-cta";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };
const introMessage = encodeURIComponent(
  "Hola, quiero solicitar mi sesión introductoria gratuita de 30 minutos para conocer el método."
);
const whatsappUrl = PHONE_NUMBER
  ? `https://wa.me/${PHONE_NUMBER}?text=${introMessage}`
  : "#contacto";

function WhatsAppLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <a href={whatsappUrl} target={PHONE_NUMBER ? "_blank" : undefined} rel={PHONE_NUMBER ? "noopener noreferrer" : undefined} className={`sales-button ${className}`}>{children}<span aria-hidden="true">↗</span></a>;
}

export default function LandingPage() {
  return (
    <main className="sales-page">
      <LocalBusinessJsonLd />
      <header className="sales-header">
        <a className="sales-brand" href="#inicio" aria-label="Tu Tutor de Inglés, inicio"><span className="sales-brand-mark">t.</span><span>TU TUTOR DE INGLÉS</span></a>
        <nav aria-label="Navegación principal">
          <a href="#metodo">El método</a><a href="#muestra">Clase de muestra</a><a href="#oferta">Precio</a>
          <WhatsAppLink className="sales-button-small">Solicita tu sesión introductoria gratuita</WhatsAppLink>
        </nav>
      </header>

      <section id="inicio" className="sales-hero">
        <div className="sales-hero-copy">
          <p className="sales-eyebrow">Clases individuales · En línea · Todo México</p>
          <h1>¿Ya estudiaste inglés, pero todavía no hablas con <em>naturalidad?</em></h1>
          <p className="sales-lede">Practica con historias cortas, mejora tu pronunciación y aprende vocabulario que puedes usar. Clases individuales para adultos y jóvenes adultos que ya han estudiado inglés.</p>
          <div className="sales-actions"><WhatsAppLink>Solicita tu sesión introductoria gratuita</WhatsAppLink><a className="sales-button sales-button-secondary" href="#muestra">Conoce el método ↓</a></div>
          <p className="sales-micro">30 minutos gratis para conocernos · Después, $50 MXN por una hora individual.</p>
        </div>
        <div className="sales-hero-art" aria-label="Retrato del tutor junto a una muestra de lectura">
          <div className="sales-art-kicker"><span>Tu tutor · San Diego</span><span>Clases en línea</span></div>
          <Image src="/tutor-avatar-cutout.png" alt="Retrato ilustrado de tu tutor de inglés" fill priority sizes="(max-width: 800px) 100vw, 45vw" className="sales-tutor-portrait" />
          <div className="sales-hero-reading"><span>Una historia breve</span><strong>A different point of view.</strong><small>Leer · comprender · conversar</small></div>
        </div>
      </section>

      <div className="sales-strip"><span>Clases individuales</span><span>Por WhatsApp</span><span>Desde cualquier lugar de México</span><span>Para quienes ya estudiaron inglés</span></div>

      <section id="metodo" className="sales-section">
        <div className="sales-section-head"><div><p className="sales-eyebrow">Una clase, paso a paso</p><h2>Leer es el comienzo.<br/>Entender y hablar es la meta.</h2></div><p>En cada sesión trabajamos con historias cortas. La lectura nos da contexto para practicar sonidos, descubrir vocabulario y expresar lo que entendiste con tus propias palabras.</p></div>
        <div className="sales-steps">
          <article><span>01 / LEER</span><h3>Lee en voz alta</h3><p>Lees una historia breve, adaptada a tus intereses, trabajo, estudios u objetivos. Escucho con atención y anoto lo que podemos pulir.</p></article>
          <article><span>02 / MEJORAR</span><h3>Afina tu inglés</h3><p>Después de cada lectura, practicamos pronunciación y exploramos vocabulario útil, incluyendo conexiones correctas entre inglés y español.</p></article>
          <article><span>03 / COMUNICAR</span><h3>Comprende y conversa</h3><p>Respondes preguntas sobre la historia y conversamos sobre sus ideas para practicar cómo expresarte en inglés.</p></article>
        </div>
      </section>

      <section id="muestra" className="sales-sample-section">
        <div className="sales-sample-head"><div><p className="sales-eyebrow">Pruébalo aquí</p><h2>Así se aprende con una historia.</h2></div><p>Una muestra breve de cómo una lectura se convierte en práctica de pronunciación, vocabulario y comprensión.</p></div>
        <div className="sales-sample-grid">
          <article className="sales-story"><span className="sales-panel-label">01 · Lee la historia</span><h3>A different point of view</h3><p>Sometimes, Elena and her coworker saw a problem in different ways. Elena listened carefully, explained her idea, and asked a question. They understood each other better and found a solution together.</p><div className="sales-story-foot">Historia breve de muestra · Lee despacio y en voz alta.</div></article>
          <aside className="sales-learning-panel"><span className="sales-panel-label">02 · Pronunciación y vocabulario</span><div className="sales-vocab"><div><strong>carefully</strong><span>Con cuidado o atención. Aproximación para hispanohablantes: “KÉR-fli”; lleva fuerza en la primera sílaba.</span></div><div><strong>solution</strong><span>Solución. Se relaciona con “solución” en español; ambas vienen del latín <em>solutio</em>.</span></div><div><strong>understood</strong><span>Entendió / entendieron. Es el pasado de <em>understand</em>.</span></div></div><span className="sales-panel-label">03 · Comprueba lo que entendiste</span><ol><li>How did Elena and her coworker see the problem?</li><li>What did Elena do to explain her idea?</li><li>What happened after they understood each other?</li></ol><p className="sales-sample-note">En una clase conversamos sobre tus respuestas y practicamos cómo explicarlas con tus propias palabras.</p></aside>
        </div>
        <p className="sales-sample-caption">Este ejemplo muestra el método. En tus clases, las historias se adaptan a tu vida, tus estudios y tu trabajo.</p>
      </section>

      <section className="sales-tutor"><div><p className="sales-eyebrow">Tu tutor</p><h2>Inglés nativo, explicado con contexto.</h2><p>Soy hablante nativo de inglés, de San Diego. En cada clase individual, te acompaño a convertir lo que ya estudiaste en comprensión y expresión natural, con historias relacionadas con tus metas.</p></div></section>

      <section id="oferta" className="sales-offer"><div><p className="sales-eyebrow">Empieza con una conversación</p><h2>Una sesión introductoria gratuita.</h2><p>30 minutos para conocer el método, hablar de tus objetivos y ver si estas clases son para ti. Una sesión gratis por estudiante; no necesitas comprar nada para probarla.</p><ul><li>Clases individuales de una hora</li><li>En línea por WhatsApp</li><li>Desde cualquier lugar de México</li></ul></div><div className="sales-price"><span>Primera sesión · Gratis</span><strong>30 <small>minutos</small></strong><p>Después, cada clase individual de una hora:</p><b>$50 <small>MXN / hora</small></b><WhatsAppLink>Solicita tu sesión introductoria gratuita</WhatsAppLink></div></section>

      <section id="contacto" className="sales-closing"><p className="sales-eyebrow">Tu siguiente paso</p><h2>Ya tienes algunas bases. Vamos a convertirlas en confianza.</h2><p>Escríbeme por WhatsApp para solicitar tu sesión introductoria gratuita de 30 minutos.</p><WhatsAppLink>Solicita tu sesión introductoria gratuita</WhatsAppLink><p className="sales-contact-number">{PHONE_NUMBER ? `WhatsApp: +${PHONE_NUMBER}` : "WhatsApp disponible próximamente"}</p></section>
      <SalesStickyCTA href={whatsappUrl} label="Solicita tu sesión introductoria gratuita" />
      <footer className="sales-footer"><span>© {new Date().getFullYear()} Tu Tutor de Inglés</span><span>Clases individuales en línea · México</span><span><a href="/aviso-de-privacidad">Privacidad</a> · <a href="/terminos">Términos</a></span></footer>
    </main>
  );
}
