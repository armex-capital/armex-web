import type { ReactNode } from "react";
import { Nav } from "../Nav";
import { Footer } from "../Footer";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Plantilla para documentos legales: encabezado, índice lateral y secciones numeradas. */
export function LegalPage({
  eyebrow,
  title,
  intro,
  meta,
  sections,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  meta: { label: string; value: ReactNode }[];
  sections: LegalSection[];
}) {
  return (
    <>
      <Nav />
      <main className="px-6 pt-36 pb-28 md:pt-44">
        <header className="mx-auto max-w-6xl">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="display mt-6 text-[clamp(2.4rem,5vw,4.4rem)]">{title}</h1>
          <div className="mt-8 max-w-3xl text-lg leading-relaxed font-light text-ivory/80">{intro}</div>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label} className="bg-night p-5">
                <dt className="text-[0.66rem] font-semibold tracking-[0.2em] text-gold uppercase">{m.label}</dt>
                <dd className="mt-2 text-[0.92rem] leading-relaxed text-ivory/85">{m.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mx-auto mt-20 grid max-w-6xl gap-14 lg:grid-cols-[15rem_1fr] lg:gap-20">
          <nav aria-label="Índice" className="hidden lg:block">
            <ol className="sticky top-32 space-y-3 border-l border-line pl-5 text-[0.85rem]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-mist transition-colors hover:text-ivory">
                    <span className="mr-2 text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 space-y-16">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="flex items-baseline gap-4 border-b border-line pb-4 text-2xl font-light tracking-tight">
                  <span className="text-sm font-semibold text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                <div className="legal-body mt-6">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

/** Tabla legal que en celular se convierte en tarjetas apiladas. */
export function LegalTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line">
      <table className="w-full border-collapse text-left text-[0.92rem]">
        <thead className="hidden bg-ink/60 md:table-header-group">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3.5 text-[0.66rem] font-semibold tracking-[0.18em] text-gold uppercase">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="block border-t border-line first:border-t-0 md:table-row md:first:border-t">
              {r.map((c, j) => (
                <td key={j} className="block px-5 py-2 align-top leading-relaxed first:pt-4 last:pb-4 md:table-cell md:py-4">
                  <span className="mb-1 block text-[0.62rem] font-semibold tracking-[0.18em] text-gold uppercase md:hidden">{head[j]}</span>
                  <span className={j === 0 ? "font-medium text-ivory" : "font-light text-ivory/80"}>{c}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pill({ tone, children }: { tone: "ok" | "warn"; children: ReactNode }) {
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-[0.12em] uppercase ${
        tone === "warn" ? "border-gold/50 text-gold" : "border-line-strong text-mist"
      }`}
    >
      {children}
    </span>
  );
}
