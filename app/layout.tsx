import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

// Títulos: serifa editorial com eixos de "maciez" e "wonk" (itálico com personalidade,
// lembra rótulo impresso em tipografia). Usada em vários pesos e no itálico de destaque.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
});

// Texto corrido: sans humanista, discreta e leve para leitura no celular.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Associação dos Apicultores de Cabo Verde · Sul de Minas",
  description:
    "Mel puro, com origem mapeada, direto dos apiários de Cabo Verde (MG). Conheça os produtores, as florações e o mapeamento de apiários feito com o IFSULDEMINAS e o GEGAM.",
  openGraph: {
    title: "Associação dos Apicultores de Cabo Verde",
    description: "Mel com endereço: produtores, florações e apiários mapeados no Sul de Minas.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1C3326",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${dmSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
