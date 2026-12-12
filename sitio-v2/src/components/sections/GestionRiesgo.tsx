"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "../Reveal";

/**
 * Gestión de riesgo. Escena fija mientras se hace scroll: una línea dorada recorre seis etapas,
 * nunca cruza el "Límite de riesgo" y termina trazando la M de Armex.
 * Dibujo ilustrativo: no representa resultados ni datos.
 */

const ETAPAS = [
  { t: "Evaluación de escenarios", d: "Antes de operar se analizan los escenarios posibles y cómo responder a cada uno." },
  { t: "Control de exposición", d: "La exposición se define y se limita de antemano, sin decisiones improvisadas." },
  { t: "Disciplina operativa", d: "Cada operación sigue un proceso establecido, independiente de la emoción del momento." },
  { t: "Seguimiento de posiciones", d: "Las posiciones abiertas se supervisan de forma continua durante las sesiones." },
  { t: "Análisis de volatilidad", d: "Las condiciones de volatilidad se evalúan para ajustar el criterio de participación." },
  { t: "Supervisión metodológica", d: "La metodología se revisa de forma periódica para mantener su consistencia." },
];

const W = 1200;
const H = 520;
const LIMIT = 430;
const STAGE_X = [110, 290, 470, 650, 830, 1010];

// Recorrido: se mueve entre etapas, se acerca al límite y regresa, nunca lo cruza.
const PTS: [number, number][] = [
  [20, 300],
  [110, 250],
  [200, 330],
  [290, 285],
  [380, 360],
  [470, 300],
  [560, 340],
  [650, 260],
  [720, 395],
  [775, 220],
  [830, 405],
  [900, 280],
  [1010, 300],
  [1050, 320],
];

function catmull(pts: [number, number][]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

// Final: la M (subida, valle central, subida, bajada).
const M_PATH = " L1065 140 L1110 250 L1155 140 L1170 320";
const PATH = catmull(PTS) + M_PATH;

export function GestionRiesgo() {
  const ref = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const draw = useTransform(scrollYProgress, [0.04, 0.9], reduce ? [1, 1] : [0, 1], { clamp: true });
  const [active, setActive] = useState(reduce ? ETAPAS.length - 1 : -1);
  const dotX = useMotionValue(PTS[0][0]);
  const dotY = useMotionValue(PTS[0][1]);
  // Móvil: el dibujo es más ancho que la pantalla y se desplaza siguiendo la línea.
  const pan = useTransform(draw, [0.15, 0.95], ["0%", "-37.5%"]);
  const mGlow = useTransform(draw, [0.93, 1], [0, 0.6]);

  useMotionValueEvent(draw, "change", (v) => {
    const el = pathRef.current;
    if (el) {
      const pt = el.getPointAtLength(el.getTotalLength() * v);
      dotX.set(pt.x);
      dotY.set(pt.y);
      // Etapa activa: la última cuya x ya alcanzó la punta de la línea.
      let a = -1;
      STAGE_X.forEach((x, i) => {
        if (pt.x >= x - 10 && v > 0.01) a = i;
      });
      setActive(a);
    }
  });

  return (
    <section ref={ref} id="riesgo" className="relative h-[300vh]">
      <div className="sticky top-0 flex h-svh flex-col justify-center px-6 pt-20">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-6 md:grid-cols-[1.7fr_1fr] md:items-end md:gap-16">
            <div>
              <Reveal>
                <span className="eyebrow">Gestión de riesgo</span>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="display mt-6 text-[clamp(2rem,3.4vw,3.3rem)]">
                  El riesgo como parte fundamental
                  <span className="text-metal block pb-2">de cada decisión.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.16}>
              <p className="leading-relaxed font-light text-ivory/80">
                La gestión del riesgo no es una etapa: acompaña cada paso del proceso, desde el análisis previo hasta
                la supervisión posterior.
              </p>
            </Reveal>
          </div>

          {/* Escena */}
          <div className="relative mx-auto mt-8 md:mt-8 md:max-w-[min(100%,92svh)]">
            <div className="max-md:-mx-6 max-md:overflow-hidden max-md:px-6">
            <motion.svg style={{ ["--pan" as string]: pan }} viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full overflow-visible max-md:w-[160%] max-md:max-w-none max-md:[transform:translateX(var(--pan))] md:max-h-[40svh]" role="img" aria-labelledby="riesgo-desc">
              <desc id="riesgo-desc">
                Dibujo ilustrativo: una línea recorre seis etapas de gestión de riesgo sin cruzar el límite de riesgo y
                termina formando la M de Armex.
              </desc>
              <defs>
                <linearGradient id="rg-line" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="var(--gold)" stopOpacity="0.35" />
                  <stop offset="0.7" stopColor="var(--gold)" />
                  <stop offset="1" stopColor="var(--gold-soft)" />
                </linearGradient>
                <linearGradient id="rg-zone" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="var(--gold)" stopOpacity="0" />
                  <stop offset="1" stopColor="var(--gold)" stopOpacity="0.08" />
                </linearGradient>
              </defs>

              {/* Líneas de etapa */}
              {STAGE_X.map((x, i) => (
                <g key={x}>
                  <line
                    x1={x}
                    x2={x}
                    y1={40}
                    y2={LIMIT}
                    stroke={i <= active ? "var(--gold)" : "var(--line-strong)"}
                    strokeOpacity={i <= active ? 0.55 : 1}
                    strokeWidth="1"
                    style={{ transition: "stroke 0.6s, stroke-opacity 0.6s" }}
                  />
                  <text
                    x={x}
                    y={26}
                    textAnchor="middle"
                    className="text-[15px] tracking-[0.2em]"
                    fill={i <= active ? "var(--gold)" : "var(--muted)"}
                    style={{ transition: "fill 0.6s" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </text>
                </g>
              ))}

              {/* Límite de riesgo */}
              <rect x="0" y={LIMIT - 80} width={W} height="80" fill="url(#rg-zone)" />
              <line x1="0" x2={W} y1={LIMIT} y2={LIMIT} stroke="var(--gold)" strokeOpacity="0.7" strokeDasharray="6 8" />
              <text x="0" y={LIMIT + 30} className="text-[14px] tracking-[0.2em] uppercase" fill="var(--gold)">
                Límite de riesgo
              </text>

              {/* Recorrido */}
              <path d={PATH} fill="none" stroke="var(--line)" strokeWidth="1.5" />
              <motion.path
                ref={pathRef}
                d={PATH}
                fill="none"
                stroke="url(#rg-line)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength: draw }}
              />
              {!reduce && (
                <motion.g style={{ x: dotX, y: dotY }}>
                  <circle r="12" fill="var(--gold)" opacity="0.18" />
                  <circle r="4.5" fill="var(--gold-soft)" />
                </motion.g>
              )}
              {/* Brillo de la M al completarse */}
              <motion.path
                d={"M1050 320" + M_PATH}
                fill="none"
                stroke="var(--gold-soft)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: reduce ? 0.5 : mGlow, filter: "blur(6px)" }}
              />
            </motion.svg>
            </div>

            {/* Etapas: desktop en fila, móvil en lista */}
            <ol className="mt-4 hidden grid-cols-6 gap-3 md:grid">
              {ETAPAS.map((e, i) => (
                <li
                  key={e.t}
                  className={`border-t pt-4 transition-colors duration-700 ${
                    i <= active ? "border-gold" : "border-line"
                  }`}
                >
                  <h3 className={`text-sm font-normal transition-colors duration-700 ${i <= active ? "text-ivory" : "text-mist"}`}>
                    {e.t}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed text-mist transition-opacity duration-700 ${
                      i === active ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {e.d}
                  </p>
                </li>
              ))}
            </ol>
            {/* Móvil: solo la etapa activa */}
            <div className="mt-6 min-h-[118px] border-t border-gold/60 pt-4 md:hidden" aria-live="polite">
              <span className="text-xs tracking-[0.2em] text-gold">
                {String(Math.max(active, 0) + 1).padStart(2, "0")} / 06
              </span>
              <h3 className="mt-2 text-lg font-light">{ETAPAS[Math.max(active, 0)].t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-mist">{ETAPAS[Math.max(active, 0)].d}</p>
            </div>

            <p className="mt-6 text-xs text-mist/80">
              Dibujo ilustrativo. No representa resultados ni el desempeño de ninguna operación.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
