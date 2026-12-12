"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { GlobeCanvas } from "./GlobeCanvas";
import { IntroMark } from "./IntroMark";
import { Starfield } from "../Starfield";
import { GhostLink, PrimaryButton } from "../Buttons";

/**
 * Un paso de texto que aparece y desaparece según el scroll.
 * at: [entra, visible, empieza a salir, fuera]. Todos los valores entre 0 y 1;
 * "first" lo deja visible desde el inicio y "last" no sale nunca.
 */
function Step({
  p,
  at,
  edge,
  className,
  children,
}: {
  p: MotionValue<number>;
  at: [number, number, number, number];
  edge?: "first" | "last";
  className: string;
  children: ReactNode;
}) {
  const [a, b, c, d] = at;
  const range = edge === "first" ? [0, c, d] : edge === "last" ? [a, b, 1] : at;
  const oOut = edge === "first" ? [1, 1, 0] : edge === "last" ? [0, 1, 1] : [0, 1, 1, 0];
  const yOut = edge === "first" ? [0, 0, -28] : edge === "last" ? [28, 0, 0] : [28, 0, 0, -28];
  const opacity = useTransform(p, range, oOut);
  const y = useTransform(p, range, yOut);
  const pointerEvents = useTransform(opacity, (o) => (o > 0.6 ? "auto" : "none"));
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return (
    <motion.div style={{ opacity, y, pointerEvents, visibility }} className={className}>
      {children}
    </motion.div>
  );
}

/** Fracción del scroll que ocupa la entrada con la M (antes del globo). */
const INTRO = 0.16;

const STEP_BOTTOM =
  "absolute inset-x-0 top-24 px-6 text-center md:top-auto md:bottom-[6vh]";

export function GlobeStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // p = progreso de la historia del globo (empieza cuando termina la entrada)
  const p = useTransform(raw, [INTRO, 1], [0, 1]);

  const globeOpacity = useTransform(raw, [INTRO * 0.62, INTRO], [0, 1]);
  const globeY = useTransform(raw, [INTRO * 0.62, INTRO * 1.35], ["18vh", "0vh"]);
  const legend = useTransform(p, [0.24, 0.32], [0, 1]);
  const cue = useTransform(raw, [INTRO * 0.8, INTRO, INTRO + 0.04], [0, 1, 0]);
  const scrollHint = useTransform(raw, [0, INTRO * 0.25], [1, 0]);
  const progressBar = useTransform(raw, [0, 1], [0, 1]);
  // Paso 1 entra al terminar la entrada y sale como antes
  const s1 = INTRO;
  const s1at: [number, number, number, number] = [s1 * 0.8, s1 + 0.01, s1 + 0.08 * (1 - s1), s1 + 0.16 * (1 - s1)];
  const heroVeil = useTransform(raw, [INTRO * 0.8, INTRO, s1at[3]], [0, 1, 0]);

  return (
    <section id="inicio" ref={ref} aria-label="Armex Capital" className="relative h-[560vh]">
      <a
        href="#la-firma"
        className="sr-only focus:not-sr-only focus:fixed focus:top-24 focus:left-6 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm"
      >
        Saltar la animación
      </a>
      <div className="sticky top-0 h-dvh overflow-hidden">
        {/* Luz ambiental detrás del globo */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,color-mix(in_srgb,var(--panel-2)_55%,transparent),transparent_70%)]" />
        <Starfield />
        <motion.div style={{ opacity: globeOpacity, y: globeY }} className="absolute inset-0">
          <GlobeCanvas progress={p} />
        </motion.div>
        <IntroMark p={raw} end={INTRO} />

        {/* Indicación de scroll durante la entrada */}
        <motion.div
          style={{ opacity: scrollHint }}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-[5vh] flex flex-col items-center gap-3 text-[0.68rem] font-semibold tracking-[0.3em] text-mist uppercase"
        >
          Desliza
          <span className="relative h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-gold" />
          </span>
        </motion.div>
        {/* Velo inferior para legibilidad del texto */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-night via-night/70 to-transparent" />

        {/* Velo detrás del título para que se lea sobre los continentes */}
        <motion.div
          style={{ opacity: heroVeil }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_34%,color-mix(in_srgb,var(--bg)_78%,transparent),color-mix(in_srgb,var(--bg)_35%,transparent)_60%,transparent_85%)] max-md:bg-[radial-gradient(ellipse_95%_55%_at_50%_38%,color-mix(in_srgb,var(--bg)_82%,transparent),color-mix(in_srgb,var(--bg)_40%,transparent)_65%,transparent_90%)]"
        />

        {/* Paso 1 — horizonte */}
        <Step p={raw} at={s1at} className="absolute inset-x-0 top-[17vh] px-6 text-center md:top-[15vh]">
          <h1>
            <span className="eyebrow block">
              Armex Capital<span className="hidden sm:inline"> · Private Capital Management</span>
            </span>
            <span className="display mt-6 block text-[clamp(2.7rem,6.4vw,6.6rem)] text-ivory">Private Capital.</span>
            <span className="display text-metal block pb-2 text-[clamp(2.7rem,6.4vw,6.6rem)]">
              Disciplined Management.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed font-light text-ivory/80 md:text-lg">
            Disciplina, tecnología y análisis aplicados a los mercados financieros.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <PrimaryButton href="#la-firma">Conocer nuestra firma</PrimaryButton>
            <GhostLink href="#relaciones-privadas">Relaciones privadas</GhostLink>
          </div>
        </Step>

        {/* Mercados al pie del paso 1 */}
        <motion.ul
          style={{ opacity: cue }}
          className="absolute inset-x-0 bottom-[5vh] hidden items-center justify-center gap-10 md:flex"
          aria-label="Mercados"
        >
          {["Divisas", "Oro", "Nasdaq 100", "S&P 500"].map((m) => (
            <li key={m} className="flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.26em] text-mist uppercase">
              <span className="size-1 rounded-full bg-gold" />
              {m}
            </li>
          ))}
        </motion.ul>

        {/* Leyenda del globo */}
        <motion.div
          style={{ opacity: legend }}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[40.5%] hidden -translate-y-1/2 justify-between px-[max(4vw,calc(50%-38rem))] md:flex"
        >
          <span className="flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.26em] text-ivory/85 uppercase">
            <span className="size-2 rounded-full border border-ivory/80" /> Centros de mercado
          </span>
          <span className="flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.26em] text-ivory/85 uppercase">
            <span className="size-2 rounded-full bg-gold" /> Sede Armex
          </span>
        </motion.div>

        {/* Paso 2 — plazas */}
        <Step p={p} at={[0.27, 0.33, 0.41, 0.47]} className={STEP_BOTTOM}>
          <Eyebrow>Mercados globales</Eyebrow>
          <h2 className="display mt-4 text-[clamp(2rem,4.2vw,3.9rem)]">Los mercados nunca se detienen.</h2>
          <p className="mx-auto mt-4 max-w-xl font-light text-mist md:text-lg">
            Divisas, oro e índices bursátiles se negocian en Asia, Europa y América, casi las 24 horas.
          </p>
        </Step>

        {/* Paso 3 — arcos */}
        <Step p={p} at={[0.48, 0.55, 0.68, 0.74]} className={STEP_BOTTOM}>
          <Eyebrow>Una sola metodología</Eyebrow>
          <h2 className="display mt-4 text-[clamp(2rem,4.2vw,3.9rem)]">Los analizamos desde un solo lugar.</h2>
          <p className="mx-auto mt-4 max-w-xl font-light text-mist md:text-lg">
            Desde Cuernavaca seguimos las sesiones de América, Europa y Asia con un mismo proceso disciplinado.
          </p>
        </Step>

        {/* Paso 4 — cierre */}
        <Step p={p} at={[0.78, 0.86, 1, 1]} edge="last" className={STEP_BOTTOM}>
          <Eyebrow>Armex Capital</Eyebrow>
          <h2 className="display mt-4 text-[clamp(2.2rem,4.8vw,4.6rem)]">
            Disciplina antes
            <span className="text-metal block pb-1">que intuición.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-light text-mist md:text-lg">
            Análisis, gestión del riesgo y tecnología al servicio de una participación ordenada en los mercados.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <PrimaryButton href="#la-firma">Conocer nuestra firma</PrimaryButton>
            <GhostLink href="#relaciones-privadas">Relaciones privadas</GhostLink>
          </div>
        </Step>

        {/* Indicador de avance de la historia */}
        <div aria-hidden className="absolute right-5 top-1/2 hidden h-28 w-px -translate-y-1/2 bg-line md:block">
          <motion.div style={{ scaleY: progressBar }} className="h-full w-full origin-top bg-gold" />
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow inline-flex items-center gap-4">
      <span className="h-px w-8 bg-gold/60" />
      {children}
      <span className="h-px w-8 bg-gold/60" />
    </span>
  );
}
