import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SeaSnacky",
  description:
    "SeaSnacky adalah marketplace camilan laut premium lengkap dengan edukasi nutrisi dan dashboard bisnis real-time.",
  metadataBase: new URL("https://seasnacky.example"),
  openGraph: {
    title: "SeaSnacky",
    description:
      "Belanja camilan laut, temukan resep sehat, dan pantau performa bisnis dalam satu platform modern.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SeaSnacky",
    description:
      "Marketplace camilan laut dengan fitur edukasi, ulasan terverifikasi, dan insight penjualan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}