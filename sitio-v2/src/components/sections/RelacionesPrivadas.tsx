import { LogoMark } from "../Logo";
import { GhostLink, PrimaryButton } from "../Buttons";
import { Reveal } from "../Reveal";

/** Relaciones privadas: canal de contacto institucional. Sin mensajes de "invierte ya" ni promesas. */
const DATOS = [
  {
    k: "Oficina",
    v: (
      <>
        Corporativo Cuernavaca, Torre 3, Piso 7, Of. 712
        <br />
        Av. de los 50 Metros, Col. Villas del Lago
        <br />
        Cuernavaca, Morelos, C.P. 62374
      </>
    ),
  },
  {
    k: "Horario",
    v: (
      <>
        Lunes a viernes, 9:00 a 18:00 h
        <br />
        Sábado, 10:00 a 14:00 h
      </>
    ),
  },
  {
    k: "Teléfonos",
    v: (
      <>
        <a className="hover:text-gold" href="tel:+527779991165">
          777 999 1165
        </a>
        {" · "}
        <a className="hover:text-gold" href="tel:+527779991166">
          777 999 1166
        </a>
        <br />
        WhatsApp{" "}
        <a className="hover:text-gold" href="https://wa.me/527778553500">
          777 855 3500
        </a>
      </>
    ),
  },
];

export function RelacionesPrivadas() {
  return (
    <section id="relaciones-privadas" className="relative scroll-mt-24 overflow-hidden px-6 py-32 md:py-48">
      {/* M gigante de fondo */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center">
        <LogoMark className="h-auto w-[min(1100px,140vw)] text-gold opacity-[0.06] [html.light_&]:opacity-[0.07]" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,color-mix(in_srgb,var(--gold)_10%,transparent),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <span className="eyebrow">Relaciones privadas</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display mt-6 text-[clamp(2.2rem,4.6vw,4.3rem)]">
            Relaciones construidas sobre
            <span className="text-metal block pb-2">confianza y profesionalismo.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed font-light text-ivory/85">
            Atendemos a cada persona y empresa de forma directa y confidencial. Si desea conocer a la firma, nuestro
            equipo le atenderá con gusto.
          </p>
        </Reveal>
        <Reveal delay={0.24} className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <PrimaryButton href="https://wa.me/527778553500">Escribir por WhatsApp</PrimaryButton>
          <GhostLink href="mailto:atclientes@armexcapital.com">atclientes@armexcapital.com</GhostLink>
        </Reveal>
      </div>

      <dl className="relative mx-auto mt-20 grid max-w-5xl gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-28 md:grid-cols-3">
        {DATOS.map((d, i) => (
          <Reveal key={d.k} delay={i * 0.08} className="bg-night/90 p-8 backdrop-blur-sm">
            <dt className="text-[10px] tracking-[0.22em] text-gold uppercase">{d.k}</dt>
            <dd className="mt-4 text-sm leading-relaxed text-ivory/85">{d.v}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
