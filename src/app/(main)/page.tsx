import { PHONE_NUMBER } from "@/shared/seo/business";
import { LocalBusinessJsonLd } from "@/shared/seo/local-business-jsonld";
import Image from "next/image";
import SalesStickyCTA from "./sales-sticky-cta";
import { MessageCircle } from "lucide-react";

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };
const introMessage = encodeURIComponent(
  "Hola, quiero solicitar mi sesión introductoria gratuita de 30 minutos para conocer el método."
);
const whatsappUrl = PHONE_NUMBER
  ? `https://wa.me/${PHONE_NUMBER}?text=${introMessage}`
  : "#contacto";
const formattedPhone =
  PHONE_NUMBER.length === 12 && PHONE_NUMBER.startsWith("52")
    ? `+52 ${PHONE_NUMBER.slice(2, 5)} ${PHONE_NUMBER.slice(5, 8)} ${PHONE_NUMBER.slice(8)}`
    : `+${PHONE_NUMBER}`;

function WhatsAppLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <a href={whatsappUrl} target={PHONE_NUMBER ? "_blank" : undefined} rel={PHONE_NUMBER ? "noopener noreferrer" : undefined} className={`sales-button ${className}`}><MessageCircle size={17} aria-hidden="true" />{children}<span aria-hidden="true">↗</span></a>;
}

export default function LandingPage() {
  return (
    <main className="sales-page">
      <LocalBusinessJsonLd />
      <header className="sales-header">
        <a className="sales-brand" href="#inicio" aria-label="Tu Tutor de Inglés, inicio"><span className="sales-brand-mark">t.</span><span>TU TUTOR DE INGLÉS</span></a>
        <nav aria-label="Navegación principal">
          <a href="#metodo">El método</a><a href="#muestra">Clase de muestra</a><a href="#preguntas">Preguntas</a><a href="#oferta">Precio</a>
          <WhatsAppLink className="sales-button-small">Pide tu intro gratis por WhatsApp</WhatsAppLink>
        </nav>
      </header>

      <section id="inicio" className="sales-hero">
        <div className="sales-hero-copy">
          <p className="sales-eyebrow">Clases individuales · En línea · Todo México</p>
          <h1>¿Ya estudiaste inglés, pero todavía no hablas con <em>naturalidad?</em></h1>
          <p className="sales-lede">Practica con historias cortas, mejora tu pronunciación y aprende vocabulario que puedes usar. Clases individuales para adultos y jóvenes adultos que ya han estudiado inglés.</p>
          <div className="sales-actions"><WhatsAppLink>Pide tu intro gratis por WhatsApp</WhatsAppLink><a className="sales-method-link" href="#metodo">Conoce el método ↓</a></div>
          <p className="sales-micro">30 minutos gratis para conocernos · Después, $50 MXN por una hora individual.</p>
        </div>
        <div className="sales-hero-art" aria-label="Retrato del tutor junto a una muestra de lectura">
          <div className="sales-art-kicker"><span>Tu tutor · Inglés nativo</span><span>Clases en línea</span></div>
          <div className="sales-portrait-area"><Image src="/tutor-avatar-cutout.png" alt="Retrato ilustrado de Mauricio, tu tutor de inglés" width={460} height={460} priority unoptimized className="sales-tutor-portrait" /></div>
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

      <section className="sales-personalization"><div className="sales-section-head"><div><p className="sales-eyebrow">Historias hechas para ti</p><h2>Inglés conectado con tu vida.</h2></div><p>En una sesión puedes leer hasta ocho historias cortas. Partimos de situaciones cotidianas y adaptamos algunas a tus estudios, tu trabajo y tus objetivos.</p></div><div className="sales-context-grid"><article><span>VIDA COTIDIANA</span><h3>Usa el inglés fuera del libro.</h3><p>Una cafetería, una película, un viaje, una cita o una conversación con amigos: practicamos expresiones ligadas a experiencias reales.</p></article><article><span>ESTUDIOS Y TRABAJO</span><h3>Practica lo que te importa.</h3><p>Si trabajas en salud, por ejemplo, podemos crear historias relacionadas con pacientes y situaciones de tu campo, además de lecturas generales.</p></article></div><p className="sales-learning-note">Cada lectura retoma palabras que ya conoces y suma vocabulario nuevo. Así tu comprensión y expresión crecen de una sesión a la siguiente.</p></section>

      <section id="muestra" className="sales-sample-section">
        <div className="sales-sample-head"><div><p className="sales-eyebrow">Pruébalo aquí</p><h2>Así se aprende con una historia.</h2></div><p>Una muestra breve de cómo una lectura se convierte en práctica de pronunciación, vocabulario y comprensión.</p></div>
        <div className="sales-sample-grid">
          <article className="sales-story"><span className="sales-panel-label">01 · Lee la historia</span><h3>A last-minute change</h3><p>Elena was supposed to meet her friend after work, but a last-minute problem delayed her. She texted to explain. Her friend replied, “No worries. I was going to stop by the bookstore anyway.” By the time Elena arrived, they still had enough time to talk over coffee.</p><div className="sales-story-foot">Historia de muestra · Lee despacio y en voz alta.</div></article>
          <aside className="sales-learning-panel"><span className="sales-panel-label">02 · Pronunciación y vocabulario</span><div className="sales-vocab"><div><strong>supposed to</strong><span>Se esperaba que / tenía previsto. Aproximación: “sa-PÓUZD tu”; el énfasis cae en <em>posed</em>.</span></div><div><strong>stop by</strong><span>Pasar un momento o hacer una visita breve. Es una expresión común en conversaciones cotidianas.</span></div><div><strong>minute</strong><span>En <em>last-minute</em>, significa “minuto”. Inglés <em>minute</em> y español <em>minuto</em> vienen del latín <em>minuta</em>, “pequeña parte”.</span></div></div><span className="sales-panel-label">03 · Comprueba lo que entendiste</span><ol><li>Why was Elena late?</li><li>What did her friend plan to do before meeting Elena?</li><li>What does “stop by” mean in this story?</li></ol><p className="sales-sample-note">En clase conversamos sobre tus respuestas y practicamos cómo explicar la historia con tus propias palabras.</p></aside>
        </div>
        <p className="sales-sample-caption">Este ejemplo muestra el método. En tus clases, las historias se adaptan a tu vida, tus estudios y tu trabajo.</p>
        <div className="sales-inline-cta"><WhatsAppLink>Pide tu intro gratis por WhatsApp</WhatsAppLink></div>
      </section>

      <section className="sales-tutor"><div><p className="sales-eyebrow">Tu tutor</p><h2>Inglés nativo, explicado con contexto.</h2><p>Soy Mauricio Tellez, hablante nativo de inglés. En cada clase individual, te acompaño a convertir lo que ya estudiaste en comprensión y expresión natural, con historias relacionadas con tus metas.</p><WhatsAppLink>Pide tu intro gratis por WhatsApp</WhatsAppLink></div></section>

      <section id="preguntas" className="sales-faq"><p className="sales-eyebrow">Preguntas frecuentes</p><h2>Antes de empezar</h2><details><summary>¿Para quién son estas clases?</summary><p>Para adultos y jóvenes adultos que ya han estudiado inglés y quieren comprender más, mejorar su pronunciación y expresarse con naturalidad. No son para empezar desde cero.</p></details><details><summary>¿Cómo es una clase?</summary><p>Lees historias cortas en voz alta. Después trabajamos pronunciación, vocabulario y comprensión, y conversamos sobre la historia.</p></details><details><summary>¿Cómo me conecto?</summary><p>Las clases son individuales y en línea por WhatsApp. Puedes conectarte desde tu teléfono o laptop, desde cualquier lugar de México con internet.</p></details><details><summary>¿Cuánto cuesta?</summary><p>Una sesión introductoria gratuita de 30 minutos por estudiante. Después, cada clase individual dura una hora y cuesta $50 MXN.</p></details></section>

      <section id="oferta" className="sales-offer"><div><p className="sales-eyebrow">Empieza con una conversación</p><h2>Una sesión introductoria gratuita.</h2><p>30 minutos para conocer el método, hablar de tus objetivos y ver si estas clases son para ti. Una sesión gratis por estudiante; no necesitas comprar nada para probarla.</p><ul><li>Clases individuales de una hora</li><li>En línea por WhatsApp</li><li>Desde cualquier lugar de México</li></ul></div><div className="sales-price"><span>Primera sesión · Gratis</span><strong>30 <small>minutos</small></strong><p>Después, cada clase individual de una hora:</p><b>$50 <small>MXN / hora</small></b><WhatsAppLink>Pide tu intro gratis por WhatsApp</WhatsAppLink></div></section>

      <section id="contacto" className="sales-closing"><p className="sales-eyebrow">Tu siguiente paso</p><h2>Ya tienes algunas bases. Vamos a convertirlas en confianza.</h2><p>Escríbeme por WhatsApp para solicitar tu sesión introductoria gratuita de 30 minutos.</p><WhatsAppLink>Pide tu intro gratis por WhatsApp</WhatsAppLink><a className="sales-contact-number" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp: {formattedPhone}</a></section>
      <SalesStickyCTA href={whatsappUrl} label="Pide tu intro gratis por WhatsApp" />
      <footer className="sales-footer"><span>© {new Date().getFullYear()} Tu Tutor de Inglés</span><span>Clases individuales en línea · México</span><span><a href="/aviso-de-privacidad">Privacidad</a> · <a href="/terminos">Términos</a></span></footer>
    </main>
  );
}
