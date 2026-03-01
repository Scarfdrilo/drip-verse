import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Drip Verse | Web3 Fashion Metaverse",
  description: "El primer metaverso donde tu ropa digital tiene valor real. Colecciona, intercambia y vende NFTs de moda con royalties para diseñadores.",
  keywords: ["metaverse", "fashion", "NFT", "Web3", "moda", "avatars", "blockchain"],
  openGraph: {
    title: "Drip Verse | Web3 Fashion Metaverse",
    description: "Tu estilo. Tu avatar. Tu economía.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
