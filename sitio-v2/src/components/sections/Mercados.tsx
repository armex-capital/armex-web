"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "../Reveal";

/**
 * Mercados. Muro de tarjetas inclinado en 3D (dos filas en movimiento) y debajo las cuatro áreas.
 * Regla: sin precios, sin gráficas de resultados, sin porcentajes. Solo patrones abstractos.
 */

type Kind = "fx" | "metal" | "index";

const INSTRUMENTOS: { sym: string; name: string; cat: string; kind: Kind; sesion: string }[] = [
  { sym: "EUR/USD", name: "Euro · Dólar", cat: "Divisas", kind: "fx", sesion: "Londres · Nueva York" },
  { sym: "XAU/USD", name: "Oro", cat: "Metales preciosos", kind: "metal", sesion: "Londres · Nueva York" },
  { sym: "NQ", name: "Nasdaq 100", cat: "Futuros", kind: "index", sesion: "CME · Chicago" },
  { sym: "GBP/USD", name: "Libra · Dólar", cat: "Divisas", kind: "fx", sesion: "Londres" },
  { sym: "ES", name: "S&P 500", cat: "Futuros", kind: "index", sesion: "CME · Chicago" },
  { sym: "USD/JPY", name: "Dólar · Yen", cat: "Divisas", kind: "fx", sesion: "Tokio · Nueva York" },
  { sym: "MNQ", name: "Micro Nasdaq 100", cat: "Futuros", kind: "index", sesion: "CME · Chicago" },
  { sym: "MES", name: "Micro S&P 500", cat: "Futuros", kind: "index", sesion: "CME · Chicago" },
];

const AREAS = [
  { t: "Foreign Exchange", es: "Divisas", d: "Mercado internacional de divisas.", kind: "fx" as Kind },
  { t: "Precious Metals", es: "Metales preciosos", d: "Análisis y operación del mercado del oro.", kind: "metal" as Kind },
  {
    t: "Nasdaq Futures",
    es: "Futuros Nasdaq",
    d: "Participación en instrumentos de futuros vinculados al Nasdaq.",
    kind: "index" as Kind,
  },
  {
    t: "S&P 500 Futures",
    es: "Futuros S&P 500",
    d: "Análisis y operación de instrumentos de futuros vinculados al S&P 500.",
    kind: "index" as Kind,
  },
];

/** Patrón abstracto por tipo de mercado (no representa precios). */
function Pattern({ kind, seed = 0 }: { kind: Kind; seed?: number }) {
  if (kind === "fx")
    return (
      <svg viewBox="0 0 240 90" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const a = 18 + ((seed * 7 + k * 5) % 14);
          return (
            <path
              key={k}
              d={`M0 ${45 + k * 4} C 60 ${45 - a + k * 4}, 120 ${45 + a + k * 4}, 180 ${45 + k * 4} S 240 ${45 - a / 2 + k * 4}, 260 ${45 + k * 4}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
              opacity={0.9 - k * 0.13}
            />
          );
        })}
      </svg>
    );
  if (kind === "metal")
    return (
      <svg viewBox="0 0 240 90" className="h-full w-full" aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="0.7">
          <path d="M90 18 L150 18 L172 40 L120 80 L68 40 Z" />
          <path d="M68 40 L172 40 M90 18 L104 40 L120 80 L136 40 L150 18 M104 40 L120 18 L136 40" />
          <circle cx="120" cy="47" r="40" opacity="0.25" />
        </g>
      </svg>
    );
  return (
    <svg viewBox="0 0 240 90" className="h-full w-full" aria-hidden>
      <g fill="currentColor">
        {Array.from({ length: 12 }).map((_, c) =>
          Array.from({ length: 4 }).map((__, r) => {
            const on = (c * 3 + r * 5 + seed) % 7 < 3;
            return (
              <rect key={`${c}-${r}`} x={14 + c * 18} y={14 + r * 17} width="10" height="10" rx="1.5" opacity={on ? 0.85 : 0.18} />
            );
          }),
        )}
      </g>
    </svg>
  );
}

function Card({ i }: { i: (typeof INSTRUMENTOS)[number] & { seed: number } }) {
  return (
    <div className="relative flex h-[190px] w-[280px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-line bg-ink/80 p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur-sm [html.light_&]:shadow-[0_30px_60px_-30px_rgba(14,27,46,0.25)]">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] tracking-[0.22em] text-gold uppercase">{i.cat}</div>
          <div className="mt-2 text-2xl font-light tracking-tight text-ivory">{i.sym}</div>
          <div className="text-xs text-mist">{i.name}</div>
        </div>
        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_var(--gold)]" />
      </div>
      <div className="h-[64px] text-gold/55">
        <Pattern kind={i.kind} seed={i.seed} />
      </div>
      <div className="text-[10px] tracking-[0.18em] text-mist uppercase">{i.sesion}</div>
    </div>
  );
}

function Row({ items, reverse, dur }: { items: (typeof INSTRUMENTOS)[number][]; reverse?: boolean; dur: number }) {
  const twice = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`marquee flex w-max gap-5 pr-5 ${reverse ? "marquee-rev" : ""}`}
      style={{ ["--marquee-dur" as string]: `${dur}s` }}
    >
      {twice.map((it, k) => (
        <Card key={k} i={{ ...it, seed: k }} />
      ))}
    </div>
  );
}

export function Mercados() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // La marquesina se pausa cuando el muro no está en pantalla.
  const live = useInView(ref, { margin: "100px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotX = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [38, 38, 38] : [52, 36, 26]);
  const rotZ = useTransform(scrollYProgress, [0, 1], reduce ? [-12, -12] : [-16, -9]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);

  const rowA = INSTRUMENTOS.slice(0, 4);
  const rowB = INSTRUMENTOS.slice(4);
  const rowC = [INSTRUMENTOS[1], INSTRUMENTOS[4], INSTRUMENTOS[0], INSTRUMENTOS[6]];

  return (
    <section id="mercados" className="relative scroll-mt-24 overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="eyebrow">Mercados</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display mt-6 text-[clamp(2.5rem,5.2vw,4.8rem)]">
            Participación en
            <span className="text-metal block pb-2">mercados globales.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed font-light text-ivory/85">
            Divisas, metales preciosos e índices bursátiles: mercados profundos y líquidos que siguen el ritmo de la
            economía global en las sesiones de Asia, Europa y América.
          </p>
        </Reveal>
      </div>

      {/* Muro 3D */}
      <div
        data-live={live || undefined}
        ref={ref}
        className="marquee-wall relative mt-10 h-[460px] overflow-hidden md:mt-6 md:h-[620px]"
        style={{ perspective: "1400px" }}
        aria-label="Instrumentos que analizamos"
        role="img"
      >
        <motion.div
          className="absolute top-1/2 left-1/2 flex w-[2400px] flex-col gap-5"
          style={{ x: "-50%", translateY: "-50%", y, rotateX: rotX, rotateZ: rotZ, transformStyle: "preserve-3d" }}
        >
          <Row items={rowA} dur={70} />
          <Row items={rowB} dur={60} reverse />
          <Row items={rowC} dur={80} />
        </motion.div>
        {/* Desvanecidos en los bordes */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--bg)_0%,transparent_22%,transparent_70%,var(--bg)_100%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--bg)_0%,transparent_18%,transparent_82%,var(--bg)_100%)]" />
      </div>

      {/* Cuatro áreas */}
      <ul className="mx-auto grid max-w-6xl gap-px overflow-hidden border-y border-line px-6 sm:grid-cols-2 md:mt-4 lg:grid-cols-4 lg:px-0">
        {AREAS.map((a, k) => (
          <Reveal
            as="li"
            key={a.t}
            delay={k * 0.08}
            className="group relative border-b border-line py-10 last:border-b-0 sm:px-6 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:first:pl-0"
          >
            <span className="absolute top-0 left-0 h-px w-0 bg-gold transition-[width] duration-700 ease-out-quint group-hover:w-full" />
            <div className="h-10 w-24 text-gold/60 transition-colors duration-500 group-hover:text-gold">
              <Pattern kind={a.kind} seed={k} />
            </div>
            <div className="mt-6 text-[10px] tracking-[0.22em] text-gold uppercase">{a.es}</div>
            <h3 className="mt-2 text-2xl font-light tracking-tight">{a.t}</h3>
            <p className="mt-3 leading-relaxed font-light text-mist">{a.d}</p>
          </Reveal>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-6xl px-6 text-xs text-mist/80 lg:px-0">
        Ilustración conceptual. No muestra precios, cotizaciones ni resultados.
      </p>
    </section>
  );
}
