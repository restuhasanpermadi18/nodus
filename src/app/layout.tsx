import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "nodus.id — Deal Tracker & Katalog Talent Kreator Indonesia",
  description:
    "Kelola deal endorse lebih rapi dan ubah riwayat kerja jadi CV & Katalog Talent terverifikasi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" translate="no" className="notranslate">
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body className="notranslate bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}