import { Reveal } from "../Reveal";

const PILARES = [
  {
    n: "01",
    t: "Disciplina",
    d: "Una metodología estructurada para la toma de decisiones.",
  },
  {
    n: "02",
    t: "Tecnología",
    d: "Herramientas avanzadas para análisis, seguimiento y ejecución.",
  },
  {
    n: "03",
    t: "Visión estratégica",
    d: "Un enfoque orientado a la evaluación de escenarios y la gestión del riesgo.",
  },
];

export function LaFirma() {
  return (
    <section id="la-firma" className="relative scroll-mt-24 px-6 py-28 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.15fr_1fr] md:gap-20">
        <div>
          <Reveal>
            <span className="eyebrow">La Firma</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display mt-6 text-[clamp(2.5rem,5.2vw,4.8rem)]">
              Una firma privada
              <span className="text-metal block pb-2">de gestión de capital.</span>
            </h2>
          </Reveal>
        </div>
        <div className="md:pt-12">
          <Reveal delay={0.16}>
            <p className="text-lg leading-relaxed font-light text-ivory/85">
              En Armex Capital integramos análisis, tecnología y metodologías de gestión para desarrollar una
              participación disciplinada en los mercados financieros.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-6 text-sm leading-relaxed text-mist">
              Armex Capital, S.A.P.I. de C.V. · Cuernavaca, Morelos, México.
            </p>
          </Reveal>
        </div>
      </div>

      <ul className="mx-auto mt-20 grid max-w-6xl border-t border-line md:mt-28 md:grid-cols-3">
        {PILARES.map((p, i) => (
          <Reveal
            as="li"
            key={p.n}
            delay={i * 0.1}
            className="group relative border-b border-line py-10 md:border-b-0 md:border-l md:px-10 md:first:border-l-0 md:first:pl-0"
          >
            <span className="absolute top-0 left-0 h-px w-0 bg-gold transition-[width] duration-700 ease-out-quint group-hover:w-full md:first:left-0" />
            <span className="text-xs tracking-[0.2em] text-gold">{p.n}</span>
            <h3 className="mt-5 text-2xl font-light tracking-tight">{p.t}</h3>
            <p className="mt-3 leading-relaxed font-light text-mist">{p.d}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
