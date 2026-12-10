import type { Metadata } from "next";
import { LegalDoc, LegalSection } from "@/shared/legal/legal-doc";
import { BASE_URL, whatsappHref } from "@/shared/seo/business";

export const metadata: Metadata = {
  title: "Política de Reembolsos y Cancelaciones",
  description:
    "Política de reembolsos y cancelaciones de las clases de inglés de Tu Tutor de Inglés.",
  alternates: { canonical: `${BASE_URL}/reembolsos` },
};

export default function ReembolsosPage() {
  return (
    <LegalDoc
      title="Política de Reembolsos y Cancelaciones"
      updated="7 de diciembre de 2026"
    >
      <p>
        Queremos que quedes satisfecho con tus clases. Esta política explica
        cómo funcionan los reembolsos y las cancelaciones.
      </p>

      <LegalSection heading="1. Pagos por OXXO o transferencia">
        <p>
          El pago de las clases se realiza por OXXO o transferencia bancaria. Si
          pagaste por adelantado clases que aún no has tomado y decides no
          continuar, puedes solicitar la devolución de las clases no utilizadas
          escribiéndome por{" "}
          <a
            href={whatsappHref("Hola, quiero solicitar un reembolso.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline"
          >
            WhatsApp
          </a>
          . La devolución se hace por el mismo medio en que pagaste.
        </p>
      </LegalSection>

      <LegalSection heading="2. Clases parcialmente utilizadas">
        <p>
          Si ya tomaste una o más clases de un paquete de 10 que pagaste por
          adelantado, podemos devolverte la parte no utilizada, descontando las
          clases ya impartidas a $50 MXN por hora.
        </p>
      </LegalSection>

      <LegalSection heading="3. Cancelación y reprogramación de clases">
        <p>
          Si no puedes asistir a una sesión, contáctame con al menos 24 horas de
          anticipación para reprogramar sin costo. Las inasistencias sin aviso
          pueden no ser reembolsables.
        </p>
      </LegalSection>

      <LegalSection heading="4. Cómo solicitar una devolución">
        <p>
          Escríbeme por{" "}
          <a
            href={whatsappHref("Hola, quiero solicitar un reembolso.")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 underline"
          >
            WhatsApp
          </a>{" "}
          con tu nombre y el motivo. Respondo normalmente en un plazo de 2 a 3
          días hábiles.
        </p>
      </LegalSection>
    </LegalDoc>
  );
}
