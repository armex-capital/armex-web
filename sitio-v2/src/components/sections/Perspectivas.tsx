import { Reveal } from "../Reveal";

/**
 * Perspectivas de Mercado (Market Intelligence).
 * Arranca como "Próximamente": no se publican artículos de relleno.
 * Cuando haya artículos, cada tarjeta será un artículo real (categoría, título, fecha, lectura).
 */
const CATEGORIAS = [
  { tag: "Divisas", title: "El dólar y las tasas de interés", glyph: "wave" },
  { tag: "Oro", title: "El oro frente a la incertidumbre global", glyph: "facet" },
  { tag: "Índices", title: "Nasdaq y S&P 500: lo que mueve al mercado", glyph: "grid" },
] as const;

function Glyph({ kind }: { kind: (typeof CATEGORIAS)[number]["glyph"] }) {
  const common = "absolute inset-0 h-full w-full text-gold/40 transition-colors duration-700 group-hover:text-gold/70";
  if (kind === "wave")
    return (
      <svg viewBox="0 0 300 120" preserveAspectRatio="none" className={common} aria-hidden>
        {[0, 1, 2, 3, 4].map((k) => (
          <path
            key={k}
            d={`M0 ${60 + k * 9} C 50 ${20 + k * 9}, 100 ${100 + k * 9}, 150 ${60 + k * 9} S 250 ${20 + k * 9}, 300 ${60 + k * 9}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity={1 - k * 0.17}
          />
        ))}
      </svg>
    );
  if (kind === "facet")
    return (
      <svg viewBox="0 0 300 120" className={common} aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="0.8">
          <path d="M110 30 L190 30 L215 55 L150 100 L85 55 Z" />
          <path d="M85 55 L215 55 M110 30 L130 55 L150 100 L170 55 L190 30 M130 55 L150 30 L170 55" />
        </g>
      </svg>
    );
  return (
    <svg viewBox="0 0 300 120" preserveAspectRatio="none" className={common} aria-hidden>
      <g stroke="currentColor" strokeWidth="0.6">
        {Array.from({ length: 13 }, (_, k) => (
          <line key={`v${k}`} x1={k * 25} y1="0" x2={k * 25} y2="120" opacity="0.5" />
        ))}
        {Array.from({ length: 6 }, (_, k) => (
          <line key={`h${k}`} x1="0" y1={k * 24} x2="300" y2={k * 24} opacity="0.5" />
        ))}
      </g>
      <path d="M0 95 L50 80 L100 86 L150 55 L200 62 L250 35 L300 42" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Perspectivas() {
  return (
    <section id="perspectivas" className="relative scroll-mt-24 px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <Reveal>
              <span className="eyebrow">Market Intelligence</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-6 text-[clamp(2.5rem,5.2vw,4.8rem)]">
                Perspectivas
                <span className="text-metal block pb-2">de mercado.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="text-lg leading-relaxed font-light text-ivory/80">
              Análisis institucional sobre divisas, oro, índices bursátiles y el panorama macroeconómico, escrito por el
              equipo de Armex Capital.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-5 md:mt-20 md:grid-cols-3">
          {CATEGORIAS.map((c, i) => (
            <Reveal as="li" key={c.tag} delay={i * 0.1}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink/40 transition-[border-color,transform] duration-500 ease-out-quint hover:-translate-y-1 hover:border-line-strong">
                <div className="relative h-36 border-b border-line-soft bg-[radial-gradient(ellipse_at_30%_20%,color-mix(in_srgb,var(--panel-2)_70%,transparent),transparent_70%)]">
                  <Glyph kind={c.glyph} />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow !text-[0.66rem]">{c.tag}</span>
                    <span className="rounded-full border border-gold/40 px-2.5 py-1 text-[0.62rem] font-semibold tracking-[0.18em] text-gold uppercase">
                      Próximamente
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl leading-snug font-light">{c.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={0.2}>
          <p className="mt-8 text-sm text-mist">
            Los primeros análisis se publicarán en esta sección. Para recibirlos, escríbenos a{" "}
            <a href="mailto:atclientes@armexcapital.com" className="text-gold underline-offset-4 hover:underline">
              atclientes@armexcapital.com
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
