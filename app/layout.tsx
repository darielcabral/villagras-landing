import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Villagra’s Peluquería y Barbería | Catamarca",
  description:
    "Villagra’s Peluquería y Barbería en Av. Illia 509, Catamarca Capital. Cortes de hombre, corte de niño, corte de dama, perfilado de barba y servicios de peluquería.",
  keywords: [
    "Villagra’s",
    "peluquería en Catamarca",
    "barbería en Catamarca",
    "corte de hombre Catamarca",
    "corte de niño Catamarca",
    "corte de dama Catamarca",
    "perfilado de barba Catamarca",
    "Av. Illia 509",
  ],
  authors: [{ name: "Villagra’s Peluquería y Barbería" }],
  creator: "Villagra’s Peluquería y Barbería",
  openGraph: {
    title: "Villagra’s Peluquería y Barbería | Catamarca",
    description:
      "Peluquería y barbería familiar en Av. Illia 509, Catamarca Capital. Atención por orden de llegada.",
    type: "website",
    locale: "es_AR",
    siteName: "Villagra’s Peluquería y Barbería",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}