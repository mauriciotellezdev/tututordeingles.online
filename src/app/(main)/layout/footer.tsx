import Link from "next/link";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0a1120] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-white/35">© {currentYear} Tu Tutor de Inglés</p>
        <nav className="flex gap-5 text-xs text-white/40">
          <Link href="/aviso-de-privacidad" className="hover:text-white">Aviso de privacidad</Link>
          <Link href="/terminos" className="hover:text-white">Términos</Link>
        </nav>
      </div>
    </footer>
  );
}
