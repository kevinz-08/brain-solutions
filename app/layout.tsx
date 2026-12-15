import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lumoecom.com"),
  title: "Lumo Ecom — Tiendas online a medida para vender más",
  description:
    "Creamos tiendas online a medida para negocios de moda, belleza, motos, tecnología y más en Bucaramanga, Cúcuta, Medellín y Bogotá. Pagos locales, inventario real y pedidos desde la primera semana.",
  keywords: [
    "tienda online a medida",
    "desarrollo e-commerce Colombia",
    "crear tienda virtual",
    "página web para vender online",
    "agencia e-commerce",
    "desarrollo e-commerce Bucaramanga",
    "desarrollo e-commerce Cúcuta",
    "desarrollo e-commerce Medellín",
    "desarrollo e-commerce Bogotá",
    "Next.js e-commerce",
  ],
  openGraph: {
    title: "Lumo Ecom — Tiendas online a medida para vender más",
    description:
      "Tu negocio merece algo mejor que una plantilla genérica. Diseñamos e-commerce a medida con pagos locales e inventario real, desde $899.990.",
    type: "website",
    locale: "es_CO",
    siteName: "Lumo Ecom",
    url: "https://lumoecom.com",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-CO" className={inter.variable}>
      <body className={`${inter.className} bg-white text-ink-title antialiased`}>
        {children}
      </body>
    </html>
  );
}
