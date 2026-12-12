import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Página no encontrada — Armex Capital",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-center">
        <LogoMark className="pointer-events-none absolute top-1/2 left-1/2 h-auto w-[min(900px,130vw)] -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.05]" />
        <span className="eyebrow relative">Error 404</span>
        <h1 className="display relative mt-6 text-[clamp(2.4rem,6vw,5rem)]">
          Esta página
          <span className="text-metal block pb-2">no existe.</span>
        </h1>
        <p className="relative mt-6 max-w-md text-lg font-light text-mist">
          Es posible que la dirección haya cambiado. Si buscaba verificar un contrato, use el código impreso en el
          documento.
        </p>
        <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-gradient-to-b from-[#d6c49f] to-gold px-6 py-3.5 font-medium text-on-gold transition-[filter] hover:brightness-110"
          >
            Ir al inicio
          </Link>
          <a href="/verificar/" className="rounded-full border border-line-strong px-6 py-3.5 text-ivory/90 hover:border-gold">
            Verificar contrato
          </a>
        </div>
      </main>
    </>
  );
}
