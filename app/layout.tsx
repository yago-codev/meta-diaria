import type { Metadata } from "next";
import { Dosis, Inter } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const dosisSans = Dosis({
  variable: "--font-dosis-sans",
  subsets: ["latin"],
});

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meta Diária - Gerenciador de Hábitos",
  description: "Gerencie seus hábitos na palma da sua mão.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${dosisSans.variable} ${interSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col px-8">
        <Image
          src="/logo.svg"
          alt="Imagem de Logo do App Meta Diária"
          width={200}
          height={112}
          className="mx-auto mt-14 object-contain"
        />
        {children}
      </body>
    </html>
  );
}
