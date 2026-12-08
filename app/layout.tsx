import type { Metadata, Viewport } from "next";
import { DM_Sans, Young_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE } from "../src/content";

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
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.nome} · Sul de Minas`,
    template: `%s · ${SITE.nome}`,
  },
  description: SITE.descricao,
  keywords: [
    "mel",
    "mel puro",
    "apicultores",
    "Cabo Verde MG",
    "Sul de Minas",
    "mel silvestre",
    "própolis",
    "IFSULDEMINAS",
    "apiários",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.nome,
    description: "Mel com endereço: produtores, florações e apiários mapeados no Sul de Minas.",
    url: "/",
    siteName: SITE.nome,
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.nome,
    description: "Mel com endereço: produtores, florações e apiários mapeados no Sul de Minas.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1C3326",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${youngSerif.variable} ${dmSans.variable} antialiased`}>
      <body>
        {children}
        {/* Contagem de visitas sem cookies (Vercel Web Analytics) */}
        <Analytics />
      </body>
    </html>
  );
}
