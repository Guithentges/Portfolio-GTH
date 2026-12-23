import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";

const texto = Geist({ variable: "--font-texto", subsets: ["latin"] });
const titulo = Bricolage_Grotesque({ variable: "--font-titulo", subsets: ["latin"] });

export const metadata = {
  title: "Guilherme Hentges | Desenvolvedor full-stack em Recife",
  description:
    "Portfólio de Guilherme Hentges, desenvolvedor full-stack em Recife. Sites, aplicativos e sistemas, com projetos reais e contato direto pelo WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${titulo.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
