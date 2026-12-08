import type { Metadata, Viewport } from "next";
import { DM_Sans, Young_Serif } from "next/font/google";
import "./globals.css";

// Títulos: serifa encorpada de traço antigo — lembra almanaque rural e rótulo
// de mercearia, longe da serifa editorial fina que virou padrão de site gerado.
const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

// Texto corrido e rótulos: sans humanista, discreta e leve para leitura no celular.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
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
    <html lang="pt-BR" className={`${youngSerif.variable} ${dmSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
