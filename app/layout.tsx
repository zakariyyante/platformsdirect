import type { Metadata, Viewport } from "next";
import { Source_Sans_3 } from "next/font/google"
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AgeGate from "@/components/AgeGate";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";

const sourceSans = Source_Sans_3({ subsets: ["latin"], display: 'swap' });

export const metadata: Metadata = {
  title: "Classement des Plateformes de Jeux en Ligne | Plateforme Nevix",
  description: "Plateforme Nevix compare les plateformes de jeux en ligne chez des opérateurs agréés par l'ANJ. Note sur 10. 18+.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", sizes: "64x64", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#071614",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth h-full">
      <body className={`${sourceSans.className} flex min-h-full flex-col antialiased selection:bg-primary selection:text-primary-foreground`}>
        <AffiliateDisclosure />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <AgeGate />
        <Analytics />
      </body>
    </html>
  );
}
