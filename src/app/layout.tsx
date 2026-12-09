import type { Metadata, Viewport } from "next";
import { Merriweather, Nunito } from "next/font/google";
import "./globals.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-merriweather",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MiAu",
  description: "Conectando ONGs de proteção animal e adotantes com compatibilidade.",
};

export const viewport: Viewport = {
  themeColor: "#df87bb",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${merriweather.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
