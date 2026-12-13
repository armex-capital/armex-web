"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { Reveal } from "../Reveal";

/**
 * Tecnología y metodología. Tres tarjetas con visualizaciones abstractas animadas.
 * Son interfaces conceptuales: no representan paneles reales ni datos.
 */

function Bars({ on }: { on: boolean }) {
  const H = [38, 62, 45, 80, 56, 92, 70, 50, 84, 66, 74, 58];
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="bars-g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--gold-soft)" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <line x1="0" x2="240" y1="110" y2="110" stroke="var(--line-strong)" />
      {H.map((h, i) => (
        <motion.rect
          key={i}
          x={8 + i * 19}
          width="10"
          rx="2"
          fill="url(#bars-g)"
          initial={{ height: 0, y: 110, opacity: 0.25 }}
          animate={on ? { height: h, y: 110 - h, opacity: [0.25, 1, 0.8] } : undefined}
          transition={{ duration: 1.1, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  );
}

const NODES: [number, number][] = [
  [30, 60],
  [80, 25],
  [80, 95],
  [135, 60],
  [185, 25],
  [185, 95],
  [220, 60],
];
const EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 6],
  [5, 6],
];

function Network({ on, reduce }: { on: boolean; reduce: boolean }) {
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden>
      {EDGES.map(([a, b], i) => {
        const [x1, y1] = NODES[a];
        const [x2, y2] = NODES[b];
        return (
          <g key={i}>
            <motion.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--gold)"
              strokeOpacity="0.4"
              initial={{ pathLength: 0 }}
              animate={on ? { pathLength: 1 } : undefined}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.08 }}
            />
            {on && !reduce && (
              <motion.circle
                r="2.4"
                fill="var(--gold-soft)"
                initial={{ cx: x1, cy: y1, opacity: 0 }}
                animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0, 1, 0] }}
                transition={{ duration: 1.6, delay: 1 + i * 0.25, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
              />
            )}
          </g>
        );
      })}
      {NODES.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="5"
          fill="var(--panel)"
          stroke="var(--gold)"
          strokeWidth="1.2"
          initial={{ scale: 0 }}
          animate={on ? { scale: 1 } : undefined}
          transition={{ duration: 0.5, delay: i * 0.07 }}
        />
      ))}
    </svg>
  );
}

function Radar({ on, reduce }: { on: boolean; reduce: boolean }) {
  const BLIPS: [number, number][] = [
    [150, 40],
    [92, 82],
    [160, 88],
    [100, 34],
  ];
  return (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="radar-sweep" x1="0" x2="1">
          <stop offset="0" stopColor="var(--gold)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="var(--line-strong)">
        {[18, 36, 54].map((r) => (
          <circle key={r} cx="120" cy="60" r={r} />
        ))}
        <line x1="60" x2="180" y1="60" y2="60" />
        <line x1="120" x2="120" y1="0" y2="120" />
      </g>
      <motion.g
        key={on && !reduce ? "loop" : "still"}
        style={{ originX: "120px", originY: "60px" }}
        animate={on && !reduce ? { rotate: 360 } : undefined}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      >
        <path d="M120 60 L174 60 A54 54 0 0 0 158 22 Z" fill="url(#radar-sweep)" />
      </motion.g>
      {BLIPS.map(([x, y], i) => (
        <motion.circle
          key={`${i}-${reduce}`}
          cx={x}
          cy={y}
          r="3"
          fill="var(--gold-soft)"
          initial={{ opacity: 0 }}
          animate={on ? { opacity: reduce ? 0.8 : [0, 1, 0.2] } : undefined}
          transition={{ duration: 2, delay: 0.4 + i * 0.9, repeat: reduce ? 0 : Infinity, repeatDelay: 1.6 }}
        />
      ))}
    </svg>
  );
}

const CARDS = [
  {
    t: "Análisis cuantitativo",
    d: "Procesamiento de datos y evaluación sistemática de las condiciones de cada mercado.",
    tags: ["Procesamiento de datos", "Evaluación sistemática"],
    v: "bars",
  },
  {
    t: "Automatización",
    d: "Herramientas algorítmicas que dan consistencia a la ejecución y reducen el error manual.",
    tags: ["Herramientas algorítmicas", "Ejecución"],
    v: "net",
  },
  {
    t: "Seguimiento de mercados",
    d: "Monitoreo continuo de las sesiones de mercado y de las posiciones abiertas.",
    tags: ["Monitoreo", "Sesiones globales"],
    v: "radar",
  },
] as const;

export function Tecnologia() {
  const ref = useRef<HTMLUListElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  // Las animaciones en bucle solo corren mientras la sección está en pantalla.
  const live = useInView(ref);
  const reduce = !!useReducedMotion() || !live;

  return (
    <section id="tecnologia" className="relative scroll-mt-24 px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="eyebrow">Tecnología y metodología</span>
        </Reveal>
        <div className="mt-6 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-20">
          <Reveal delay={0.08}>
            <h2 className="display text-[clamp(2.5rem,5.2vw,4.8rem)]">
              Tecnología aplicada a la
              <span className="text-metal block pb-2">inteligencia financiera.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-lg leading-relaxed font-light text-ivory/85">
              Integramos análisis, automatización y seguimiento en un mismo proceso, con la tecnología al servicio de la
              disciplina.
            </p>
          </Reveal>
        </div>

        <ul ref={ref} className="mt-16 grid gap-5 md:mt-24 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal
              as="li"
              key={c.t}
              delay={i * 0.1}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-ink/70 transition-colors duration-500 hover:border-gold/50"
            >
              <div className="relative h-48 border-b border-line bg-[radial-gradient(ellipse_at_50%_120%,color-mix(in_srgb,var(--gold)_12%,transparent),transparent_70%)] p-6">
                {c.v === "bars" && <Bars on={on} />}
                {c.v === "net" && <Network on={on} reduce={reduce} />}
                {c.v === "radar" && <Radar on={on} reduce={reduce} />}
              </div>
              <div className="flex flex-1 flex-col p-7">
                <span className="text-xs tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-2xl font-light tracking-tight">{c.t}</h3>
                <p className="mt-3 flex-1 leading-relaxed font-light text-mist">{c.d}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 text-[11px] text-mist">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-xs text-mist/80">Representaciones conceptuales. No muestran sistemas ni datos reales.</p>
      </div>
    </section>
  );
}
