import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bolinhas do Lirio - Controle",
  description: "Sistema de gestão para Bolinhas do Lirio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-[#0a0a0a]`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
