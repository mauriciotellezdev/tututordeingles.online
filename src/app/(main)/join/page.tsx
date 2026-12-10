import type { Metadata } from "next";
import { MessageCircle, Banknote, Clock, UserRound } from "lucide-react";
import {
  whatsappHref,
  BASE_URL,
  WHATSAPP_DISPLAY,
} from "@/shared/seo/business";

export const metadata: Metadata = {
  title: "Contacto por WhatsApp",
  description:
    "Escríbeme por WhatsApp para agendar tus clases de inglés 1 a 1. $50 MXN por hora, pago por OXXO o transferencia bancaria.",
  alternates: { canonical: `${BASE_URL}/join` },
};

const font = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

const details = [
  {
    icon: Clock,
    title: "$50 MXN por hora",
    body: "Precio parejo. Compra 1 clase o un paquete de 10.",
  },
  {
    icon: Banknote,
    title: "OXXO o transferencia",
    body: "No hay pagos en línea en el sitio. Pagas antes de tu primera clase.",
  },
  {
    icon: UserRound,
    title: "Niños y adultos",
    body: "Clases 1 a 1, adaptadas a tu edad y tu nivel. No hay grupos.",
  },
];

export default function ContactPage() {
  return (
    <main
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 pt-24 pb-16"
      style={font}
    >
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-white/[0.08] bg-[#0f1729]/50 p-6 shadow-2xl backdrop-blur-xl md:p-10">
        <div className="text-center">
          <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-emerald-500/10">
            <MessageCircle className="size-7 text-emerald-400" />
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Escríbeme por{" "}
            <span className="font-light text-emerald-400">WhatsApp</span>
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/45">
            No hay formularios ni cuentas. Me escribes, platicamos de tu nivel y
            agendamos tu primera clase.
          </p>
        </div>

        <a
          href={whatsappHref(
            "Hola, quiero clases de inglés. Mi nombre es ___ y tengo ___ años."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.01] hover:bg-emerald-400"
        >
          <MessageCircle className="size-4" />
          Abrir WhatsApp
        </a>
        <p className="mt-3 text-center text-[11px] text-white/30">
          WhatsApp: {WHATSAPP_DISPLAY}
        </p>

        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
          <p className="text-xs font-semibold tracking-wider text-white/40 uppercase">
            Qué me cuentas al escribir
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/55">
            <li>• Tu nombre (o el de tu hijo/a) y tu edad</li>
            <li>• Tu nivel de inglés, aunque sea &quot;no sé&quot;</li>
            <li>• Qué quieres practicar o para qué lo necesitas</li>
            <li>• Si quieres 1 clase o el paquete de 10</li>
          </ul>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {details.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.title}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <Icon className="mb-3 size-4 text-blue-400" />
                <p className="text-sm font-semibold text-white">{d.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/40">
                  {d.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
