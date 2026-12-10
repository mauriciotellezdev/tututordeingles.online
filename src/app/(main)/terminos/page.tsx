import type { Metadata } from "next";
import Link from "next/link";
import { LegalDoc, LegalSection } from "@/shared/legal/legal-doc";
import { BASE_URL } from "@/shared/seo/business";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de uso del servicio de clases de inglés de Tu Tutor de Inglés.",
  alternates: { canonical: `${BASE_URL}/terminos` },
};

export default function TerminosPage() {
  return (
    <LegalDoc title="Términos y Condiciones" updated="7 de diciembre de 2026">
      <p>
        Al escribirme por WhatsApp y usar Tu Tutor de Inglés (“el servicio”),
        operado por Mauricio Tellez en Tehuacán, Puebla, México, aceptas estos
        términos.
      </p>

      <LegalSection heading="1. El servicio">
        <p>
          Ofrezco clases de inglés 1 a 1 por WhatsApp para niños y adultos, de
          todos los niveles. Las clases se adaptan a la edad y al nivel de cada
          persona. No hay clases en grupo. El precio es de $50 MXN por hora,
          parejo, y puedes tomar 1 clase o un paquete de 10.
        </p>
      </LegalSection>

      <LegalSection heading="2. Contacto y agendado">
        <p>
          No hay formularios ni cuentas en el sitio: el contacto y el agendado
          se hacen por WhatsApp. Al escribirme proporcionas tu nombre, edad y
          número de teléfono, y eres responsable de que esa información sea
          correcta. En el caso de menores de edad, el trato se hace con el
          padre, madre o tutor.
        </p>
      </LegalSection>

      <LegalSection heading="3. Pagos">
        <p>
          Los precios se muestran en pesos mexicanos (MXN). El pago se realiza
          por OXXO o transferencia bancaria antes de la clase. No procesamos
          pagos en línea a través del sitio.
        </p>
      </LegalSection>

      <LegalSection heading="4. Agendado, cambios y cancelaciones">
        <p>
          Si no puedes asistir a una sesión, avísame por WhatsApp con al menos
          24 horas de anticipación para reprogramar. Las inasistencias sin aviso
          pueden no ser reembolsables.
        </p>
      </LegalSection>

      <LegalSection heading="5. Conducta esperada">
        <p>
          Esperamos respeto mutuo durante las clases. Me reservo el derecho de
          suspender el servicio ante conductas abusivas, sin obligación de
          reembolso en dichos casos.
        </p>
      </LegalSection>

      <LegalSection heading="6. Reembolsos">
        <p>
          Las condiciones de reembolso se detallan en nuestra{" "}
          <Link href="/reembolsos" className="text-blue-400 underline">
            Política de Reembolsos y Cancelaciones
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="7. Privacidad">
        <p>
          El tratamiento de tus datos se rige por nuestro{" "}
          <Link href="/aviso-de-privacidad" className="text-blue-400 underline">
            Aviso de Privacidad
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection heading="8. Cambios a los términos">
        <p>
          Podemos actualizar estos términos; la versión vigente se publicará en
          esta página. El uso continuo del servicio implica la aceptación de los
          cambios.
        </p>
      </LegalSection>
    </LegalDoc>
  );
}
