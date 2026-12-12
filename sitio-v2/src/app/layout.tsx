import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
});

const SITE = "https://armexcapital.com";
const DESCRIPTION =
  "Private Capital. Disciplined Management. Firma privada de gestión de capital en Cuernavaca, México: disciplina, tecnología y análisis aplicados a los mercados financieros.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Armex Capital — Private Capital Management", template: "%s" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE,
    siteName: "Armex Capital",
    title: "Armex Capital — Private Capital Management",
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Armex Capital — Private Capital Management" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Armex Capital — Private Capital Management",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

/** Datos estructurados para buscadores (Organization). */
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Armex Capital",
  legalName: "Armex Capital, S.A.P.I. de C.V.",
  url: SITE,
  logo: `${SITE}/og.png`,
  email: "atclientes@armexcapital.com",
  telephone: "+52 777 999 1165",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. de los 50 Metros, Corporativo Cuernavaca, Torre 3, Piso 7, Of. 712, Col. Villas del Lago",
    addressLocality: "Cuernavaca",
    addressRegion: "Morelos",
    postalCode: "62374",
    addressCountry: "MX",
  },
  sameAs: ["https://www.facebook.com/armexcapital/", "https://www.instagram.com/armexcapital/"],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080D16" },
    { media: "(prefers-color-scheme: light)", color: "#EDF1F6" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${manrope.variable} dark antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
