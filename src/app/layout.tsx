import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AosInit } from "./_components/aos-init";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Pet Shop Dev - Cuidando do seu melhor amigo",
  description: "Serviços completos para pets: banho, tosa, consulta veterinária, vacinação, hotel e outros cuidados especializados.",
  keywords: "pet shop, banho e tosa, veterinário, cuidados com animais, cães, gatos",
  robots: "index, follow",
  authors: [{ name: "Pet Shop Dev" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://petshop-dev.vercel.app",
    title: "Pet Shop Dev - Cuidando do seu melhor amigo",
    description: "Serviços completos para pets",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <AosInit />
      </body>
    </html>
  );
}
