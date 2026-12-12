"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Reveal } from "../Reveal";

/** Hitos tomados de la Presentación Comercial ARMEX (lámina "Nuestra historia"). */
const HITOS = [
  {
    year: "2018",
    title: "Origen técnico",
    text: "El equipo fundador inicia su trayectoria en los mercados financieros internacionales.",
  },
  {
    year: "2025",
    title: "Modelo Armex",
    text: "Se desarrolla el modelo de negocio y arrancan las primeras operaciones estructuradas.",
  },
  {
    year: "Ene 2026",
    title: "Constitución formal",
    text: "Armex Capital, S.A.P.I. de C.V. se constituye bajo la legislación mercantil mexicana.",
  },
  {
    year: "Hoy",
    title: "Consolidación institucional",
    text: "Crecimiento del equipo, nueva infraestructura tecnológica y desarrollo de nuevos servicios.",
  },
];

function Hito({ i, fill, h }: { i: number; fill: MotionValue<number>; h: (typeof HITOS)[number] }) {
  // Cada hito se enciende cuando la línea dorada llega a él
  const at = HITOS.length === 1 ? 0 : i / (HITOS.length - 1);
  const on = useTransform(fill, [at - 0.08, at], [0, 1]);
  const dotScale = useTransform(on, [0, 1], [0.6, 1]);
  const textOpacity = useTransform(on, [0, 1], [0.35, 1]);
  return (
    <li className="relative pl-10 md:pl-0 md:pt-14">
      {/* Punto */}
      <span className="absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full border border-line-strong bg-night md:top-0 md:left-0">
        <motion.span style={{ opacity: on, scale: dotScale }} className="size-[7px] rounded-full bg-gold shadow-[0_0_12px_var(--gold)]" />
      </span>
      <motion.div style={{ opacity: textOpacity }}>
        <span className="display text-metal block pb-1 text-[clamp(2rem,3.4vw,3.2rem)]">{h.year}</span>
        <h3 className="mt-3 text-lg font-normal">{h.title}</h3>
        <p className="mt-2 max-w-[18rem] text-[0.95rem] leading-relaxed font-light text-mist">{h.text}</p>
      </motion.div>
    </li>
  );
}

export function Historia() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });

  return (
    <section id="historia" className="relative scroll-mt-24 px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <Reveal>
              <span className="eyebrow">Historia</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-6 text-[clamp(2.5rem,5.2vw,4.8rem)]">
                Una evolución enfocada
                <span className="text-metal block pb-2">en metodología.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="text-lg leading-relaxed font-light text-ivory/80">
              Metodología, formalidad y acompañamiento: los tres ejes que han guiado cada etapa de Armex Capital.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-20 md:mt-28">
          {/* Línea base y línea dorada que avanza con el scroll */}
          <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:top-[7px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-full">
            <motion.div
              style={{ scaleY: fill }}
              className="h-full w-full origin-top bg-gradient-to-b from-gold-soft to-gold md:hidden"
            />
            <motion.div
              style={{ scaleX: fill }}
              className="hidden h-full w-full origin-left bg-gradient-to-r from-gold to-gold-soft shadow-[0_0_10px_var(--gold)] md:block"
            />
          </div>
          <ol className="grid gap-14 md:grid-cols-4 md:gap-8">
            {HITOS.map((h, i) => (
              <Hito key={h.year} i={i} h={h} fill={fill} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
