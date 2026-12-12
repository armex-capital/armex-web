import { Reveal } from "../Reveal";

const PRINCIPIOS = [
  { t: "Análisis antes de ejecución", d: "Ninguna decisión se toma sin un análisis previo del contexto y de los escenarios." },
  { t: "Gestión del riesgo", d: "El riesgo se considera desde el inicio, no como una corrección posterior." },
  { t: "Consistencia metodológica", d: "Un mismo proceso aplicado de forma constante, sesión tras sesión." },
  { t: "Evaluación continua", d: "Los procesos se revisan de manera permanente para identificar mejoras." },
  { t: "Decisiones basadas en información", d: "Datos y análisis por encima de impulsos, rumores o intuiciones." },
  { t: "Adaptación al mercado", d: "Las condiciones cambian; el criterio se ajusta sin abandonar la disciplina." },
];

export function Filosofia() {
  return (
    <section id="filosofia" className="relative scroll-mt-24 px-6 py-28 md:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-20">
          <div>
            <Reveal>
              <span className="eyebrow">Filosofía</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-6 text-[clamp(2.5rem,5.2vw,4.8rem)]">
                Una filosofía basada
                <span className="text-metal block pb-2">en la disciplina.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <p className="text-lg leading-relaxed font-light text-ivory/85">
              Nuestro enfoque se centra en procesos, no en promesas. Seis principios guían cada decisión.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-24 md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPIOS.map((p, i) => (
            <Reveal
              as="li"
              key={p.t}
              delay={(i % 3) * 0.08}
              className="group relative overflow-hidden bg-night p-8 transition-colors duration-700 hover:bg-ink md:p-10"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gold/0 blur-3xl transition-colors duration-700 group-hover:bg-gold/15"
              />
              <span className="text-xs tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 text-xl font-light tracking-tight md:text-2xl">{p.t}</h3>
              <p className="mt-3 leading-relaxed font-light text-mist">{p.d}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-[width] duration-700 ease-out-quint group-hover:w-full" />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
