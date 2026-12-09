import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MiAu",
  description: "Conectando ONGs de proteção animal e adotantes com compatibilidade.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
