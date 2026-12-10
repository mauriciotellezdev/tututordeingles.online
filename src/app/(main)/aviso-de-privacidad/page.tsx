import type { Metadata } from "next";
import { LegalDoc, LegalSection } from "@/shared/legal/legal-doc";
import {
  BASE_URL,
  whatsappHref,
  WHATSAPP_DISPLAY,
} from "@/shared/seo/business";

export const metadata: Metadata = {
  title: "Aviso de Privacidad",
  description:
    "Aviso de privacidad de Tu Tutor de Inglés conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).",
  alternates: { canonical: `${BASE_URL}/aviso-de-privacidad` },
  robots: { index: true, follow: true },
};

export default function AvisoDePrivacidadPage() {
  return (
    <LegalDoc title="Aviso de Privacidad" updated="7 de diciembre de 2026">
      <p>
        En cumplimiento con la Ley Federal de Protección de Datos Personales en
        Posesión de los Particulares (LFPDPPP), su Reglamento y los Lineamientos
        del Aviso de Privacidad, ponemos a tu disposición el presente Aviso de
        Privacidad.
      </p>

      <LegalSection heading="1. Responsable de tus datos personales">
        <p>
          <strong className="text-white">Mauricio Tellez</strong> (“Tu Tutor de
          Inglés”), con domicilio en Tehuacán, Puebla, México, y medio de
          contacto{" "}
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline"
          >
            WhatsApp ({WHATSAPP_DISPLAY})
          </a>
          , es responsable del tratamiento y protección de tus datos personales.
        </p>
      </LegalSection>

      <LegalSection heading="2. Datos personales que recabamos">
        <p>
          Solo recabamos lo necesario para darte clases de inglés. La
          comunicación y el agendado se hacen por WhatsApp, y podemos recibir:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Datos de identificación y contacto: nombre, edad y número de
            teléfono, que nos compartes al escribirnos.
          </li>
          <li>
            Datos sobre tus clases: nivel de inglés, objetivos, horarios y el
            número de clases que tomas.
          </li>
          <li>
            Comprobantes de pago (ficha de OXXO o referencia de transferencia)
            únicamente para confirmar tu pago.
          </li>
        </ul>
        <p>
          No recabamos datos de tarjetas ni procesamos pagos en línea. No
          recabamos datos personales sensibles. Cuando se trata de menores de
          edad, los datos se comparten y tratan con el consentimiento de quien
          ejerce la patria potestad.
        </p>
      </LegalSection>

      <LegalSection heading="3. Finalidades del tratamiento">
        <p>
          <strong className="text-white">Finalidades primarias</strong>{" "}
          (necesarias para el servicio):
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Contactarte por WhatsApp y responder tus mensajes.</li>
          <li>
            Conocer tu nivel, acordar horarios y dar seguimiento a tus clases.
          </li>
          <li>Confirmar tus pagos por OXXO o transferencia bancaria.</li>
        </ul>
        <p>
          <strong className="text-white">Finalidades secundarias</strong> (no
          necesarias): envío de información promocional y mejoras del servicio.
          Puedes oponerte a estas finalidades escribiendo por WhatsApp sin que
          ello afecte la prestación del servicio.
        </p>
      </LegalSection>

      <LegalSection heading="4. Transferencias de datos">
        <p>
          Compartimos datos únicamente con los proveedores necesarios para
          operar el servicio, quienes actúan como encargados y están obligados a
          mantener la confidencialidad:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong className="text-white">Vercel y Cloudflare</strong> —
            alojamiento e infraestructura del sitio.
          </li>
          <li>
            <strong className="text-white">WhatsApp (Meta)</strong> — canal de
            comunicación que tú eliges para contactarnos.
          </li>
          <li>
            <strong className="text-white">Proveedores de analítica</strong> —
            solo si aceptas las cookies opcionales.
          </li>
        </ul>
        <p>No vendemos ni comercializamos tus datos personales con terceros.</p>
      </LegalSection>

      <LegalSection heading="5. Derechos ARCO">
        <p>
          Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte (derechos
          ARCO) al tratamiento de tus datos personales, así como a revocar tu
          consentimiento. Para ejercerlos, envía una solicitud por{" "}
          <a
            href={whatsappHref(
              "Hola, quiero ejercer mis derechos ARCO sobre mis datos personales."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline"
          >
            WhatsApp
          </a>{" "}
          indicando tu nombre, el derecho que deseas ejercer y una descripción
          clara de tu solicitud. Responderemos en los plazos que marca la ley.
        </p>
      </LegalSection>

      <LegalSection heading="6. Uso de cookies y tecnologías de rastreo">
        <p>
          Utilizamos cookies y tecnologías similares para recordar tus
          preferencias de consentimiento y, si lo aceptas, medir el rendimiento
          del sitio y de nuestra publicidad. Puedes administrar tus preferencias
          desde el aviso de cookies del sitio o desde la configuración de tu
          navegador.
        </p>
      </LegalSection>

      <LegalSection heading="7. Cambios al aviso de privacidad">
        <p>
          Este aviso puede actualizarse en cualquier momento. Publicaremos la
          versión vigente en esta página con su fecha de actualización. Te
          recomendamos revisarla periódicamente.
        </p>
      </LegalSection>

      <p className="text-xs text-white/40">
        Al escribirme por WhatsApp y utilizar Tu Tutor de Inglés manifiestas que
        has leído y aceptas el presente Aviso de Privacidad.
      </p>
    </LegalDoc>
  );
}
