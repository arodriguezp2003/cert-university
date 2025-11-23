import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Certunivertity - Certificados Universitarios Verificables en Blockchain",
  description:
    "Emite títulos digitales imposibles de falsificar usando Ethereum. Sistema de demostración para certificados universitarios verificables en blockchain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
