import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "POKELUK CLIP AI",
  description: "Encontre os melhores momentos das suas lives e prepare clipes verticais."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
