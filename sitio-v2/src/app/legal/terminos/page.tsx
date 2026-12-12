import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

/*
 * Términos de uso del SITIO WEB (no de los servicios: estos se rigen por el contrato de cada cliente).
 * Borrador v1.0 redactado el 12-dic-2026 a partir de la información de Armex ya validada en el sitio.
 * Confirmado por Javier: jurisdicción Cuernavaca, Morelos (§11, igual que en los contratos).
 * Marca ARMEX y logos: solicitud en trámite ante el IMPI (§6). Cuando se otorgue el registro,
 * cambiar a "marca registrada" e indicar el número; antes NO usar ® (usar una marca no registrada
 * como si lo estuviera es infracción conforme a la LFPPI).
 */

export const metadata: Metadata = {
  title: "Términos de Uso — Armex Capital",
  alternates: { canonical: "/legal/terminos/" },
  openGraph: { title: "Términos de Uso — Armex Capital", url: "/legal/terminos/", images: ["/og.png"] },
  description: "Términos de uso del sitio web de Armex Capital, S.A.P.I. de C.V.",
};

const EMAIL = "atclientes@armexcapital.com";
const Mail = () => (
  <a href={`mailto:${EMAIL}`} className="text-gold underline-offset-4 hover:underline">
    {EMAIL}
  </a>
);
const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-gold underline-offset-4 hover:underline">
    {children}
  </Link>
);

const sections: LegalSection[] = [
  {
    id: "aceptacion",
    title: "Aceptación de los términos",
    body: (
      <>
        <p>
          Estos Términos de Uso regulan el acceso y uso del sitio web <strong>armexcapital.com</strong> (el
          &ldquo;Sitio&rdquo;), propiedad de <strong>Armex Capital, S.A.P.I. de C.V.</strong> (&ldquo;Armex
          Capital&rdquo;), con domicilio en Av. de los 50 Mts. 100, Torre 3, Piso 7, Villas del Lago, C.P. 62374,
          Cuernavaca, Morelos, México, y RFC ACA2601135R8.
        </p>
        <p>
          Al acceder o utilizar el Sitio, usted acepta estos Términos. Si no está de acuerdo con ellos, le pedimos no
          utilizar el Sitio.
        </p>
      </>
    ),
  },
  {
    id: "objeto",
    title: "Naturaleza informativa del Sitio",
    body: (
      <>
        <p>
          El Sitio tiene fines exclusivamente institucionales e informativos: presentar a Armex Capital, su filosofía, su
          metodología y sus medios de contacto. Su contenido <strong>no constituye una oferta pública</strong>, una
          invitación a contratar, una recomendación de inversión ni asesoría financiera, fiscal o legal.
        </p>
        <p>
          A través del Sitio no se celebran contratos, no se reciben recursos ni se realizan operaciones. Cualquier
          relación con Armex Capital se formaliza únicamente mediante un contrato por escrito, firmado en forma autógrafa o
          electrónica, cuyas condiciones prevalecen sobre cualquier información publicada en el Sitio.
        </p>
      </>
    ),
  },
  {
    id: "riesgo",
    title: "Información de mercados y riesgo",
    body: (
      <>
        <p>
          Las secciones sobre mercados, metodología y Perspectivas de Mercado tienen carácter general y educativo. Los
          gráficos y visualizaciones son ilustrativos y no representan resultados de Armex Capital ni de ninguna operación.
        </p>
        <p>
          La participación en mercados financieros implica riesgos, incluida la posible pérdida del capital. Los resultados
          pasados no garantizan resultados futuros. Antes de tomar cualquier decisión, evalúe su situación particular y, en
          su caso, consulte a un asesor independiente.
        </p>
      </>
    ),
  },
  {
    id: "uso",
    title: "Uso permitido",
    body: (
      <>
        <p>Usted se compromete a utilizar el Sitio de forma lícita y a no:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Intentar acceder sin autorización a sistemas, servidores o bases de datos de Armex Capital.</li>
          <li>Interferir con el funcionamiento del Sitio, introducir código malicioso o realizar ataques de cualquier tipo.</li>
          <li>Extraer contenido de forma masiva o automatizada sin autorización previa y por escrito.</li>
          <li>Suplantar la identidad de Armex Capital, de su personal o de sus clientes.</li>
          <li>Utilizar el nombre, el logotipo o el contenido del Sitio para ofrecer productos o servicios a nombre de Armex Capital.</li>
        </ul>
        <p>El Sitio está dirigido a personas mayores de edad.</p>
      </>
    ),
  },
  {
    id: "verificacion",
    title: "Verificación de contratos",
    body: (
      <>
        <p>
          La herramienta <a href="/verificar/" className="text-gold underline-offset-4 hover:underline">Verificar contrato</a> permite comprobar, mediante el código impreso en cada
          documento, que un contrato fue emitido por Armex Capital. Su resultado confirma únicamente la autenticidad del
          documento; no constituye un estado de cuenta, una constancia de saldo ni una modificación de lo pactado.
        </p>
        <p>
          El código de verificación es confidencial. Usted es responsable de su resguardo y no debe usarlo para consultar
          documentos de terceros sin su autorización.
        </p>
      </>
    ),
  },
  {
    id: "propiedad",
    title: "Propiedad intelectual",
    body: (
      <p>
        El nombre comercial, el logotipo, los textos, gráficos, animaciones, diseños y el código del Sitio son propiedad de
        Armex Capital o se utilizan con autorización, y están protegidos por la Ley Federal del Derecho de Autor y la Ley
        Federal de Protección a la Propiedad Industrial. La marca ARMEX y sus logotipos cuentan con solicitud de registro
        en trámite ante el Instituto Mexicano de la Propiedad Industrial (IMPI). Queda prohibida su reproducción, distribución o modificación sin
        autorización previa y por escrito, salvo para uso personal y no comercial.
      </p>
    ),
  },
  {
    id: "enlaces",
    title: "Enlaces a sitios de terceros",
    body: (
      <p>
        El Sitio puede contener enlaces a sitios de terceros, como autoridades, proveedores de firma electrónica o fuentes
        de información. Armex Capital no controla ni es responsable de su contenido, disponibilidad o políticas de
        privacidad. Le recomendamos revisar los términos de cada sitio.
      </p>
    ),
  },
  {
    id: "responsabilidad",
    title: "Limitación de responsabilidad",
    body: (
      <>
        <p>
          Armex Capital procura que la información del Sitio sea correcta y esté actualizada, pero no garantiza que esté
          libre de errores u omisiones ni que el Sitio funcione de forma ininterrumpida. La información puede modificarse
          sin previo aviso.
        </p>
        <p>
          En la medida permitida por la ley, Armex Capital no será responsable de daños derivados del uso del Sitio, de la
          imposibilidad de usarlo o de decisiones tomadas con base en su contenido.
        </p>
      </>
    ),
  },
  {
    id: "privacidad",
    title: "Datos personales",
    body: (
      <p>
        El tratamiento de los datos personales que usted nos proporcione se rige por nuestro{" "}
        <A href="/legal/privacidad/">Aviso de Privacidad Integral</A>.
      </p>
    ),
  },
  {
    id: "modificaciones",
    title: "Modificaciones",
    body: (
      <p>
        Armex Capital puede modificar estos Términos en cualquier momento. Las modificaciones entrarán en vigor a partir
        de su publicación en el Sitio, con la fecha de actualización correspondiente. El uso del Sitio después de su
        publicación implica la aceptación de los cambios.
      </p>
    ),
  },
  {
    id: "ley",
    title: "Legislación aplicable y jurisdicción",
    body: (
      <p>
        Estos Términos se rigen por las leyes federales de los Estados Unidos Mexicanos. Para su interpretación y
        cumplimiento, las partes se someten a los tribunales competentes de Cuernavaca, Morelos, y renuncian a cualquier
        otro fuero que pudiera corresponderles por razón de su domicilio presente o futuro, sin perjuicio de los derechos
        que la legislación aplicable reconozca a los consumidores.
      </p>
    ),
  },
  {
    id: "contacto",
    title: "Contacto",
    body: (
      <p>
        Para cualquier duda sobre estos Términos, escriba a <Mail /> o acuda a nuestras oficinas en Corporativo
        Cuernavaca, Torre 3, Piso 7, Of. 712, de lunes a viernes de 9:00 a 18:00 y sábados de 10:00 a 14:00.
      </p>
    ),
  },
];

export default function TerminosPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Términos
          <span className="text-metal block pb-2">de uso.</span>
        </>
      }
      intro={
        <p>
          Estas son las reglas para usar el sitio web de Armex Capital. Los servicios de Armex Capital se rigen por el
          contrato que firma cada cliente.
        </p>
      }
      meta={[
        { label: "Titular", value: "Armex Capital, S.A.P.I. de C.V." },
        { label: "RFC", value: "ACA2601135R8" },
        { label: "Versión", value: "1.0 · 12 de diciembre de 2026" },
        { label: "Contacto", value: <Mail /> },
      ]}
      sections={sections}
    />
  );
}
