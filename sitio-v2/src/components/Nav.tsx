"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { LogoLockup } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const LINKS = [
  { href: "/#la-firma", label: "La Firma" },
  { href: "/#mercados", label: "Mercados" },
  { href: "/#riesgo", label: "Riesgo" },
  { href: "/#tecnologia", label: "Tecnología" },
  { href: "/#perspectivas", label: "Perspectivas" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Principal"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-4 pl-5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 sm:h-16 sm:px-3 sm:pl-6 ${
          scrolled
            ? "border-line bg-ink/70 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.35)]"
            : "border-line-soft bg-ink/30 [html.light_&]:bg-ink/60"
        }`}
      >
        <Link href="/#inicio" className="text-ivory" aria-label="Armex Capital, inicio">
          <LogoLockup className="[&>svg:first-child]:h-6 sm:[&>svg:first-child]:h-7 [&>svg:last-child]:h-[8px] sm:[&>svg:last-child]:h-[11px]" />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group relative text-[0.9rem] text-mist transition-colors duration-300 hover:text-ivory"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out-quint group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle className="mr-1" />
          <a
            href="/verificar/"
            className="rounded-full border border-line px-4 py-2.5 text-[0.85rem] text-mist transition-colors duration-300 hover:border-line-strong hover:text-ivory"
          >
            Verificar contrato
          </a>
          <Link
            href="/#relaciones-privadas"
            className="rounded-full bg-gold px-5 py-2.5 text-[0.85rem] font-medium text-on-gold transition-[background-color,transform] duration-300 hover:bg-gold-soft active:scale-[0.98]"
          >
            Relaciones privadas
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
        <ThemeToggle compact />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="relative grid size-11 place-items-center rounded-full border border-line lg:hidden"
        >
          <span
            className={`absolute h-px w-4 bg-ivory transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
          />
          <span
            className={`absolute h-px w-4 bg-ivory transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
          />
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 -z-10 bg-night/95 px-6 pt-28 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display block border-b border-line-soft py-4 text-4xl"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3">
              <Link href="/#relaciones-privadas" onClick={() => setOpen(false)} className="rounded-full bg-gold py-3.5 text-center font-medium text-on-gold">
                Relaciones privadas
              </Link>
              <a href="/verificar/" className="rounded-full border border-line-strong py-3.5 text-center text-mist">
                Verificar contrato
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
