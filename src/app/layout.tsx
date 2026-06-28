import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HitungLot — Kalkulator Saham Pintar Indonesia",
  description:
    "5 kalkulator saham gratis untuk investor IDX: Average Down, Rights Issue, Recovery, Dividen Snowball, dan Alokasi Dana. Bantu keputusan investasi lebih rasional.",
  keywords: "kalkulator saham, average down, rights issue, HMETD, TERP, dividen snowball, alokasi dana, IDX, investor Indonesia",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
