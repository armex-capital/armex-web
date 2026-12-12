import type { Metadata } from "next";
import { LegalPage, LegalTable, Pill, type LegalSection } from "@/components/legal/LegalPage";

/*
 * Fuente: "Anexo B — Aviso de Privacidad Integral", versión 3.0 (6 de mayo de 2026),
 * que acompaña a los contratos de Armex Capital. Adaptado para el sitio web:
 *  - Se quitaron los datos del cliente, el folio del contrato, el QR y las firmas.
 *  - Se añadieron: la finalidad de atender contactos hechos desde el sitio (§3)
 *    y la sección de tecnologías del sitio (§8). Ambas deben validarse con el área legal.
 * Versión 3.1 (12-dic-2026): ajustes tras revisar la LFPDPPP vigente (DOF 20-03-2025,
 * última reforma DOF 14-11-2025). Detalle en ArmexOS/11_SITIO_WEB/REVISION_AVISO_PRIVACIDAD.md
 */

export const metadata: Metadata = {
  title: "Aviso de Privacidad — Armex Capital",
  alternates: { canonical: "/legal/privacidad/" },
  openGraph: { title: "Aviso de Privacidad — Armex Capital", url: "/legal/privacidad/", images: ["/og.png"] },
  description: "Aviso de Privacidad Integral de Armex Capital, S.A.P.I. de C.V.",
};

const EMAIL = "atclientes@armexcapital.com";
const Mail = () => (
  <a href={`mailto:${EMAIL}`} className="text-gold underline-offset-4 hover:underline">
    {EMAIL}
  </a>
);

const sections: LegalSection[] = [
  {
    id: "responsable",
    title: "Identidad y domicilio del responsable",
    body: (
      <>
        <p>
          <strong>Armex Capital, S.A.P.I. de C.V.</strong> (en adelante, &ldquo;Armex Capital&rdquo;), con domicilio en
          Av. de los 50 Mts. 100, Torre 3, Piso 7, Villas del Lago, C.P. 62374, Cuernavaca, Morelos, México, y RFC
          ACA2601135R8, es responsable del tratamiento de sus datos personales conforme a la Ley Federal de Protección de
          Datos Personales en Posesión de los Particulares vigente desde el 21 de marzo de 2025.
        </p>
        <p>
          Armex Capital cuenta con un <strong>Departamento de Datos Personales</strong>, que atiende las solicitudes
          relacionadas con sus datos personales y vigila el cumplimiento de este aviso. Puede contactarlo por correo
          electrónico en <Mail />, por teléfono al 777 999 1165, o en el domicilio indicado, de lunes a viernes de 9:00 a
          18:00 h.
        </p>
      </>
    ),
  },
  {
    id: "datos",
    title: "Datos personales que serán tratados",
    body: (
      <>
        <p>
          Si usted solo visita este sitio, no le solicitamos datos personales. Si nos contacta por correo electrónico o
          WhatsApp, trataremos únicamente los datos que usted nos comparta (nombre, correo electrónico y teléfono). Si
          celebra un contrato con Armex Capital, trataremos las siguientes categorías:
        </p>
        <LegalTable
          head={["Categoría", "Datos específicos", "Clasificación"]}
          rows={[
            [
              "Identificación",
              "Nombre completo, nacionalidad, Registro Federal de Contribuyentes (RFC), CURP e identificación oficial vigente con fotografía.",
              <Pill key="o" tone="ok">Ordinario</Pill>,
            ],
            ["Contacto", "Domicilio completo, correo electrónico y número telefónico.", <Pill key="o" tone="ok">Ordinario</Pill>],
            [
              "Patrimoniales y financieros",
              "Cuenta bancaria (CLABE), origen lícito de los recursos, capacidad económica y perfil de inversión.",
              <Pill key="o" tone="ok">Ordinario</Pill>,
            ],
            [
              "Digitales",
              "Direcciones IP, marcas de tiempo, geolocalización y metadatos de trazabilidad generados durante el proceso de firma electrónica conforme a la NOM-151-SCFI-2016.",
              <Pill key="o" tone="ok">Ordinario</Pill>,
            ],
            [
              "Biométricos",
              "Solo cuando usted elige firmar de forma electrónica: fotografía facial (selfie), prueba de vida y su comparación con la fotografía de la identificación oficial, así como las imágenes del anverso y reverso de dicha identificación. Se utilizan únicamente para verificar su identidad y la autenticidad de la firma.",
              <Pill key="s" tone="warn">Sensible</Pill>,
            ],
          ]}
        />
        <p>
          Los contratos pueden firmarse de forma autógrafa en nuestras oficinas o de forma electrónica. La firma
          electrónica y la verificación de identidad se realizan a través de Firma Segura, S. de R.L. de C.V. (Mifiel), que
          trata los datos de identidad y biométricos del firmante como responsable conforme a su propio{" "}
          <a href="https://www.mifiel.com/es/privacy" target="_blank" rel="noopener noreferrer" className="text-gold underline-offset-4 hover:underline">
            aviso de privacidad
          </a>
          . La captura y el procesamiento biométrico los realiza Mifiel; Armex Capital no genera ni almacena plantillas
          biométricas y solo conserva la constancia de verificación y la evidencia de la firma que forman parte del
          expediente del contrato.
        </p>
        <p>
          La firma electrónica es opcional. Si prefiere que no se traten datos biométricos, puede firmar su contrato de
          forma autógrafa en nuestras oficinas, sin que ello afecte la prestación de los servicios.
        </p>
        <p>
          Los datos patrimoniales y financieros, así como los datos sensibles, solo se tratan con su consentimiento expreso
          y por escrito, que usted otorga al firmar el Aviso de Privacidad Integral que forma parte de su contrato. Los
          servicios de Armex Capital no están dirigidos a menores de edad y no recabamos intencionalmente sus datos.
        </p>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Finalidades del tratamiento",
    body: (
      <>
        <p>
          Las finalidades primarias son necesarias para la relación jurídica y no requieren su consentimiento adicional. Las
          finalidades secundarias requieren su consentimiento expreso.
        </p>
        <LegalTable
          head={["Finalidad", "Tipo", "¿Requiere consentimiento?"]}
          rows={[
            ["Atender las solicitudes de información y contacto que nos haga a través de este sitio.", "Primaria", "No"],
            ["Formalizar la relación jurídica mediante la celebración del Contrato de Mutuo Mercantil.", "Primaria", "No"],
            ["Gestión, administración y operación de los recursos en los términos del contrato.", "Primaria", "No"],
            [
              "Verificar y acreditar el origen lícito de los recursos conforme a la Ley Federal para la Prevención e Identificación de Operaciones con Recursos de Procedencia Ilícita (LFPIORPI).",
              "Primaria",
              "No",
            ],
            ["Dar cumplimiento a las obligaciones de pago de rendimientos y devolución de capital al vencimiento.", "Primaria", "No"],
            ["Emisión de Comprobantes Fiscales Digitales por Internet (CFDI) conforme a la legislación fiscal vigente.", "Primaria", "No"],
            ["Conservación de documentos firmados por medios electrónicos conforme a la NOM-151-SCFI-2016.", "Primaria", "No"],
            ["Cumplimiento de obligaciones legales, regulatorias y fiscales aplicables.", "Primaria", "No"],
            [
              "Envío de información comercial sobre nuevos productos de inversión, campañas de fidelización y prospección de clientes.",
              "Secundaria",
              <Pill key="si" tone="warn">Sí</Pill>,
            ],
          ]}
        />
        <p>
          Si no desea que sus datos se utilicen para finalidades secundarias, envíe su negativa a <Mail />. La negativa no
          afectará el servicio contratado. También puede inscribirse en el Registro Público para Evitar Publicidad (REPEP)
          de la Procuraduría Federal del Consumidor en{" "}
          <a href="https://repep.profeco.gob.mx" target="_blank" rel="noopener noreferrer" className="text-gold underline-offset-4 hover:underline">
            repep.profeco.gob.mx
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "transferencias",
    title: "Transferencias de datos personales",
    body: (
      <>
        <LegalTable
          head={["Destinatario", "Finalidad", "¿Requiere consentimiento?"]}
          rows={[
            [
              "Autoridades competentes, como el SAT, la UIF o la FGR",
              "Cumplimiento de obligaciones legales, fiscales y de prevención de lavado de dinero, cuando lo requieran conforme a la ley.",
              "No · art. 36, fracc. I y V",
            ],
            [
              "Instituciones financieras",
              "Ejecución de transferencias electrónicas de pago de rendimientos y devolución de capital.",
              "No · art. 36, fracc. IV y VII",
            ],
          ]}
        />
        <p>
          Armex Capital no realiza transferencias de datos personales que requieran su consentimiento. Si en el futuro
          pretendiera hacerlo, se lo informará y solicitará su aceptación previamente.
        </p>
        <p>
          Además, Armex Capital puede apoyarse en proveedores de servicios técnicos y operativos (por ejemplo,
          almacenamiento o infraestructura del sitio) que tratan los datos únicamente por cuenta de Armex
          Capital, conforme a sus instrucciones y bajo acuerdos de confidencialidad. Estas comunicaciones no constituyen
          transferencias.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    title: "Derechos del titular",
    body: (
      <LegalTable
        head={["Derecho", "Alcance"]}
        rows={[
          ["Acceso", "Conocer qué datos personales posee Armex Capital, cómo los trata, con qué finalidad y a quién los transfiere."],
          ["Rectificación", "Solicitar la corrección o actualización de sus datos cuando sean inexactos, incompletos o estén desactualizados."],
          [
            "Cancelación",
            "Solicitar la supresión de sus datos cuando ya no sean necesarios para las finalidades de este aviso o cuando revoque su consentimiento. Opera en dos fases: bloqueo y supresión definitiva.",
          ],
          [
            "Oposición",
            "Oponerse al tratamiento de sus datos para finalidades específicas, incluido el derecho a oponerse a decisiones automatizadas que produzcan efectos jurídicos o le afecten significativamente.",
          ],
          ["Revocación", <>Retirar en cualquier momento el consentimiento otorgado, sin efectos retroactivos, escribiendo a <Mail />.</>],
          [
            "Limitación de uso",
            "Solicitar que sus datos no se utilicen para finalidades secundarias (publicidad o prospección), sin que ello afecte el servicio principal contratado.",
          ],
        ]}
      />
    ),
  },
  {
    id: "procedimiento",
    title: "Procedimiento para ejercer sus derechos",
    body: (
      <LegalTable
        head={["Etapa", "Descripción"]}
        rows={[
          [
            "Cómo presentar la solicitud",
            <>
              Envíe un correo a <Mail /> o preséntese en el domicilio de Armex Capital. Su solicitud debe incluir: (i) su
              nombre y un domicilio o medio para recibir notificaciones; (ii) los documentos que acrediten su identidad o, en
              su caso, la identidad y personalidad de su representante legal; (iii) la descripción clara de los datos sobre
              los que desea ejercer su derecho, salvo en el caso de acceso; (iv) el derecho que desea ejercer y, en caso de
              rectificación, la corrección solicitada con la documentación que la sustente; y (v) cualquier otro elemento
              que facilite localizar sus datos. Si lo prefiere, puede usar nuestro{" "}
              <a href="/formato-arco" className="text-gold underline-offset-4 hover:underline">
                formato de solicitud de derechos ARCO
              </a>
              ; su uso es opcional.
            </>,
          ],
          [
            "Plazo de respuesta",
            "Armex Capital comunicará su determinación en un plazo máximo de 20 días hábiles a partir de la recepción de la solicitud. Si procede, la ejecución se realizará dentro de los 15 días hábiles siguientes. Ambos plazos podrán ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen.",
          ],
          [
            "Entrega y costo",
            "La respuesta se entregará por el mismo medio en que presentó su solicitud. El acceso se cumple mediante copias simples o documentos electrónicos. El ejercicio de los derechos es gratuito; solo podrán cobrarse los costos de reproducción, copias o envío.",
          ],
          [
            "Cuándo puede negarse",
            "Cuando no se acredite la identidad o representación, los datos no estén en posesión de Armex Capital, se lesionen derechos de terceros, exista un impedimento legal o resolución de autoridad, o el derecho ya se haya ejercido. La negativa siempre se le comunicará con su motivo.",
          ],
          [
            "Autoridad competente",
            <>
              Si Armex Capital no responde, puede acudir a la Secretaría Anticorrupción y Buen Gobierno (SABG):{" "}
              <a href="https://www.gob.mx/buengobierno" target="_blank" rel="noopener noreferrer" className="text-gold underline-offset-4 hover:underline">
                gob.mx/buengobierno
              </a>{" "}
              ·{" "}
              <a href="https://sidec.buengobierno.gob.mx" target="_blank" rel="noopener noreferrer" className="text-gold underline-offset-4 hover:underline">
                sidec.buengobierno.gob.mx
              </a>
            </>,
          ],
        ]}
      />
    ),
  },
  {
    id: "conservacion",
    title: "Conservación y seguridad de los datos",
    body: (
      <>
        <LegalTable
          head={["Categoría de dato", "Plazo de conservación"]}
          rows={[
            [
              "Datos del contrato (identificación, financieros, CFDI)",
              "Durante la vigencia del contrato y 10 años adicionales, conforme al artículo 46 del Código de Comercio, al artículo 18 de la LFPIORPI y a las obligaciones fiscales ante el SAT.",
            ],
            [
              "Evidencia de la firma electrónica (constancia de verificación, IP, marcas de tiempo, constancia NOM-151)",
              "Se conserva junto con el contrato, durante el mismo plazo, por ser prueba de su celebración. Cumplido ese plazo, se bloquea y se suprime de forma definitiva.",
            ],
            [
              "Datos relativos al incumplimiento de obligaciones contractuales",
              "Se eliminan a los 72 meses contados desde la fecha del incumplimiento, conforme al artículo 10 de la ley.",
            ],
            ["Datos de contacto enviados desde este sitio", "El tiempo necesario para atender su solicitud."],
          ]}
        />
        <p>
          Armex Capital mantiene medidas de seguridad administrativas, técnicas y físicas para proteger sus datos contra
          daño, pérdida, alteración, destrucción o acceso no autorizado. Los datos sensibles cuentan con medidas de
          seguridad reforzadas y acceso restringido, y todas las personas que intervienen en el tratamiento están
          obligadas a guardar confidencialidad.
        </p>
        <p>
          Si ocurriera una vulneración de seguridad que afecte de forma significativa sus derechos patrimoniales o morales,
          Armex Capital se lo informará de inmediato para que pueda tomar las medidas necesarias en defensa de sus
          derechos.
        </p>
      </>
    ),
  },
  {
    id: "tecnologias",
    title: "Uso de tecnologías en este sitio",
    body: (
      <>
        <p>
          Este sitio no utiliza cookies de publicidad ni herramientas de rastreo para identificarle. Únicamente guarda en su
          navegador su preferencia de visualización (modo claro u oscuro), que no constituye un dato personal y puede
          borrar en cualquier momento desde la configuración de su navegador.
        </p>
        <p>
          Nuestro proveedor de infraestructura puede registrar datos técnicos de la conexión, como la dirección IP, con el
          único fin de proteger el sitio y mantener su funcionamiento.
        </p>
      </>
    ),
  },
  {
    id: "modificaciones",
    title: "Modificaciones al aviso de privacidad",
    body: (
      <p>
        Cualquier modificación a este Aviso de Privacidad se notificará con al menos 30 días naturales de anticipación a
        través de www.armexcapital.com o mediante el correo electrónico registrado. El uso continuado del servicio tras la
        notificación constituirá aceptación de los cambios.
      </p>
    ),
  },
  {
    id: "consentimiento",
    title: "Consentimiento",
    body: (
      <>
        <p>
          Al proporcionarnos sus datos de contacto a través de los medios publicados en este sitio, usted acepta que sean
          tratados para atender su solicitud conforme a este aviso.
        </p>
        <p>
          Los clientes otorgan su consentimiento por escrito al firmar el Aviso de Privacidad Integral que forma parte de su
          contrato, incluido el consentimiento expreso para el tratamiento de datos sensibles y biométricos previsto en el
          artículo 8 de la ley.
        </p>
      </>
    ),
  },
];

export default function PrivacidadPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={
        <>
          Aviso de
          <span className="text-metal block pb-2">privacidad integral.</span>
        </>
      }
      intro={
        <p>
          En Armex Capital protegemos la información que nos confía. Este aviso explica qué datos tratamos, para qué, con
          quién los compartimos y cómo puede ejercer sus derechos.
        </p>
      }
      meta={[
        { label: "Responsable", value: "Armex Capital, S.A.P.I. de C.V." },
        { label: "RFC", value: "ACA2601135R8" },
        { label: "Versión", value: "3.1 · actualizada el 12 de diciembre de 2026" },
        { label: "Contacto", value: <Mail /> },
      ]}
      sections={sections}
    />
  );
}
