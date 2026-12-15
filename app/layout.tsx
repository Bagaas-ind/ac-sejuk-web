import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AC Sejuk TITL | Layanan Service AC",
    template: "%s | AC Sejuk TITL",
  },
  description:
    "Informasi layanan service dan perawatan AC dari program Teknik Instalasi Tenaga Listrik SMKN 1 Kabupaten Tangerang.",
  applicationName: "AC Sejuk TITL",
  keywords: [
    "service AC",
    "perawatan AC",
    "SMKN 1 Kabupaten Tangerang",
    "Teknik Instalasi Tenaga Listrik",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "AC Sejuk TITL",
    title: "AC Sejuk TITL | Layanan Service AC",
    description:
      "Informasi layanan service dan perawatan AC dari program Teknik Instalasi Tenaga Listrik.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}