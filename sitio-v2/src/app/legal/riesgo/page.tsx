import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

/*
 * Aviso de riesgo v1.0 (12-dic-2026), redactado por Claude a partir del texto de riesgo ya usado en el sitio.
 * §5 (naturaleza mercantil, sin cobertura IPAB) confirmado por Javier el 12-dic-2026.
 */

export const metadata: Metadata = {
  title: "Aviso de Riesgo — Armex Capital",
  alternates: { canonical: "/legal/riesgo/" },
  openGraph: { title: "Aviso de Riesgo — Armex Capital", url: "/legal/riesgo/", images: ["/og.png"] },
  description: "Información sobre los riesgos de participar en mercados financieros.",
};

const sections: LegalSection[] = [
  {
    id: "general",
    title: "Riesgo general",
    body: (
      <p>
        La participación en mercados financieros implica riesgos, incluida la posible pérdida parcial o total del
        capital. Ninguna metodología, tecnología o proceso de gestión del riesgo elimina por completo esa posibilidad.
      </p>
    ),
  },
  {
    id: "mercado",
    title: "Riesgos propios de los mercados",
    body: (
      <ul className="list-disc space-y-3 pl-5">
        <li>
          <strong>Volatilidad:</strong> los precios de divisas, metales preciosos e índices bursátiles pueden moverse de
          forma brusca e impredecible por factores económicos, políticos o geopolíticos.
        </li>
        <li>
          <strong>Apalancamiento:</strong> los instrumentos de futuros y divisas suelen operarse con apalancamiento, lo que
          amplifica tanto las ganancias como las pérdidas.
        </li>
        <li>
          <strong>Liquidez y brechas de precio:</strong> en ciertos momentos puede no ser posible ejecutar una orden al
          precio esperado, por ejemplo al abrir el mercado o ante noticias relevantes.
        </li>
        <li>
          <strong>Tipo de cambio:</strong> las operaciones en mercados internacionales pueden verse afectadas por las
          variaciones entre monedas.
        </li>
      </ul>
    ),
  },
  {
    id: "operativo",
    title: "Riesgos operativos y tecnológicos",
    body: (
      <p>
        El uso de plataformas, conexiones, herramientas algorítmicas y proveedores tecnológicos conlleva riesgos de fallas,
        interrupciones, retrasos o errores de ejecución. Armex Capital aplica controles y supervisión para mitigarlos, sin
        que ello implique su eliminación total.
      </p>
    ),
  },
  {
    id: "resultados",
    title: "Resultados pasados e información ilustrativa",
    body: (
      <>
        <p>Los resultados pasados no garantizan resultados futuros.</p>
        <p>
          Los gráficos, animaciones y ejemplos del sitio son ilustrativos y no representan resultados de Armex Capital, de
          sus clientes ni de ninguna operación. El contenido de Perspectivas de Mercado es informativo y no constituye una
          recomendación.
        </p>
      </>
    ),
  },
  {
    id: "naturaleza",
    title: "Naturaleza de la relación",
    body: (
      <>
        <p>
          Armex Capital, S.A.P.I. de C.V. es una sociedad mercantil. Las relaciones con sus clientes se formalizan mediante
          contratos de naturaleza mercantil, que establecen por escrito sus condiciones, plazos y obligaciones, y que
          prevalecen sobre cualquier información publicada en el sitio.
        </p>
        <p>
          Dichos contratos no constituyen depósitos bancarios y no están cubiertos por el Instituto para la Protección al
          Ahorro Bancario (IPAB).
        </p>
      </>
    ),
  },
  {
    id: "decision",
    title: "Decisión informada",
    body: (
      <p>
        Antes de celebrar cualquier contrato, lea con atención sus condiciones, resuelva sus dudas con el equipo de Armex
        Capital y, si lo considera necesario, consulte a un asesor independiente. Consulte también nuestros{" "}
        <Link href="/legal/terminos/" className="text-gold underline-offset-4 hover:underline">
          Términos de Uso
        </Link>{" "}
        y nuestro{" "}
        <Link href="/legal/privacidad/" className="text-gold underline-offset-4 hover:underline">
          Aviso de Privacidad
        </Link>
        .
      </p>
    ),
  },
];

export default function RiesgoPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Aviso
          <span className="text-metal block pb-2">de riesgo.</span>
        </>
      }
      intro={
        <p>
          La disciplina y la gestión del riesgo son la base de nuestro trabajo, y también lo es hablar con claridad sobre los
          riesgos que implica participar en los mercados financieros.
        </p>
      }
      meta={[
        { label: "Emisor", value: "Armex Capital, S.A.P.I. de C.V." },
        { label: "Aplica a", value: "Todo el contenido del sitio" },
        { label: "Versión", value: "1.0 · 12 de diciembre de 2026" },
        {
          label: "Contacto",
          value: (
            <a href="mailto:atclientes@armexcapital.com" className="text-gold underline-offset-4 hover:underline">
              atclientes@armexcapital.com
            </a>
          ),
        },
      ]}
      sections={sections}
    />
  );
}
