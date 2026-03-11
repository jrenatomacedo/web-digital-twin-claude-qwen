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
  title: "José Renato Oliveira | Tech Lead & Systems Architecture",
  description: "Gerente de Desenvolvimento | Tech Lead | Arquitetura de Sistemas | Gestão Ágil - Mais de 13 anos de experiência em liderança de equipes e gestão do ciclo de vida de projetos",
  keywords: ["Tech Lead", "Desenvolvimento de Sistemas", "Arquitetura de Software", "Gestão Ágil", "Scrum", "Java", "Python", "AWS"],
  authors: [{ name: "José Renato Oliveira" }],
  openGraph: {
    title: "José Renato Oliveira | Tech Lead & Systems Architecture",
    description: "Gerente de Desenvolvimento | Tech Lead | Arquitetura de Sistemas | Gestão Ágil",
    type: "profile",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
