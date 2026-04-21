import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Pisos ATM — Arte y Tecnología en Madera",
  description:
    "Desde 1993 instalamos y restauramos pisos de madera, laminados, deck, escaleras, cubiertas y guardaescobas en Colombia. Guayacán, granadillo, carreto y más.",
  keywords:
    "pisos de madera Colombia, instalación pisos madera, restauración pisos, deck madera WPC, escaleras madera, laminado, guardaescobas, cubiertas, guayacán, granadillo, carpintería Colombia, pisos ATM",
  icons: {
    icon: "/images/logo-pisos-atm.webp",
    shortcut: "/images/logo-pisos-atm.webp",
    apple: "/images/logo-pisos-atm.webp",
  },
  openGraph: {
    title: "Pisos ATM — Arte y Tecnología en Madera",
    description:
      "Desde 1993 instalamos y restauramos pisos de madera en Colombia. Guayacán, granadillo, parquet, deck y más.",
    siteName: "Pisos ATM",
    locale: "es_CO",
    type: "website",
  },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Pisos ATM",
  description:
    "Instalación, restauración y mantenimiento de pisos de madera, deck, escaleras, cubiertas y guardaescobas en Colombia desde 1993.",
  url: "https://pisosatm.com",
  telephone: "+573103410331",
  email: "servicioalcliente@pisosatm.com",
  foundingDate: "1993",
  areaServed: "Colombia",
  address: {
    "@type": "PostalAddress",
    addressCountry: "CO",
  },
  sameAs: [
    "https://www.instagram.com/pisos_atm/",
    "https://www.facebook.com/pisos.atm.5",
    "https://www.linkedin.com/in/pisos-atm-84927a18b/",
    "https://x.com/PISOSATM",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de pisos de madera",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Instalación de pisos de madera" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Restauración de pisos de madera" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Deck exterior en madera y WPC" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Escaleras de madera" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cubiertas en madera y WPC" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Guardaescobas en madera" } },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${lato.variable}`}>
      <head>
        {/* Favicon — explicit links for max browser compatibility */}
        <link rel="icon" href="/images/logo-pisos-atm.webp" type="image/webp" />
        <link rel="shortcut icon" href="/images/logo-pisos-atm.webp" type="image/webp" />
        <link rel="apple-touch-icon" href="/images/logo-pisos-atm.webp" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppBubble />
      </body>
    </html>
  );
}
