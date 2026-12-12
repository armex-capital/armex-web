import { LogoMark, LogoWordmark } from "./Logo";

const COLS = [
  {
    t: "La Firma",
    l: [
      ["Quiénes somos", "/#la-firma"],
      ["Filosofía", "/#filosofia"],
      ["Historia", "/#historia"],
    ],
  },
  {
    t: "Mercados",
    l: [
      ["Divisas", "/#mercados"],
      ["Oro", "/#mercados"],
      ["Nasdaq 100", "/#mercados"],
      ["S&P 500", "/#mercados"],
    ],
  },
  {
    t: "Recursos",
    l: [
      ["Gestión de riesgo", "/#riesgo"],
      ["Tecnología", "/#tecnologia"],
      ["Perspectivas de mercado", "/#perspectivas"],
      ["Verificar contrato", "/verificar/"],
    ],
  },
  {
    t: "Legal",
    l: [
      ["Aviso de privacidad", "/legal/privacidad/"],
      ["Términos de uso", "/legal/terminos/"],
      ["Aviso de riesgo", "/legal/riesgo/"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line px-6 pt-20 pb-10">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <div className="flex items-center gap-4 text-ivory">
            <LogoMark className="h-12 w-auto" />
            <LogoWordmark className="h-4 w-auto" />
          </div>
          <p className="display mt-8 text-3xl">
            Private Capital.
            <span className="text-metal block pb-1">Disciplined Management.</span>
          </p>
          <address className="mt-8 text-sm leading-relaxed text-mist not-italic">
            Corporativo Cuernavaca, Torre 3, Piso 7, Of. 712
            <br />
            Av. de los 50 metros, Col. Villas del Lago
            <br />
            Cuernavaca, Morelos 62374
          </address>
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.facebook.com/armexcapital/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Armex Capital en Facebook"
              className="grid size-10 place-items-center rounded-full border border-line text-mist transition-colors hover:border-gold hover:text-gold"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/armexcapital/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Armex Capital en Instagram"
              className="grid size-10 place-items-center rounded-full border border-line text-mist transition-colors hover:border-gold hover:text-gold"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {COLS.map((c) => (
            <div key={c.t}>
              <h3 className="eyebrow">{c.t}</h3>
              <ul className="mt-6 space-y-3.5">
                {c.l.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-[0.92rem] text-ivory/75 transition-colors duration-300 hover:text-ivory">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl gap-10 border-t border-line pt-10 md:grid-cols-2">
        <div>
          <h3 className="eyebrow flex items-center gap-4">
            Información corporativa <span className="h-px w-8 bg-gold/50" />
          </h3>
          <p className="mt-5 text-[0.82rem] leading-relaxed text-mist">
            Armex Capital, S.A.P.I. de C.V. es una sociedad mexicana con domicilio en Cuernavaca, Morelos.
          </p>
          <p className="mt-4 text-[0.82rem] leading-relaxed text-mist">
            <span className="text-ivory/85">Aviso de privacidad simplificado.</span> Armex Capital, S.A.P.I. de C.V., con
            domicilio en Av. de los 50 Mts. 100, Torre 3, Piso 7, Villas del Lago, Cuernavaca, Morelos, tratará los datos de
            contacto que nos envíe (nombre, correo y teléfono) para atender su solicitud y, solo si usted lo acepta, para
            enviarle información sobre nuestros servicios. Puede negarse a este último uso o ejercer sus derechos escribiendo
            a atclientes@armexcapital.com. Consulte el{" "}
            <a href="/legal/privacidad/" className="text-gold underline-offset-4 hover:underline">
              aviso de privacidad integral
            </a>
            .
          </p>
        </div>
        <div>
          <h3 className="eyebrow flex items-center gap-4">
            Aviso de riesgo <span className="h-px w-8 bg-gold/50" />
          </h3>
          <p className="mt-5 text-[0.82rem] leading-relaxed text-mist">
            La participación en mercados financieros implica riesgos, incluida la posible pérdida del capital. Los
            resultados pasados no garantizan resultados futuros. La información de este sitio es institucional y no
            constituye una oferta, recomendación ni asesoría de inversión.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col justify-between gap-3 border-t border-line pt-8 text-[0.8rem] text-mist sm:flex-row">
        <span>© 2026 Armex Capital, S.A.P.I. de C.V.</span>
        <a href="/verificar/" className="text-gold transition-colors hover:text-gold-soft">
          Verificar contrato
        </a>
      </div>
    </footer>
  );
}
