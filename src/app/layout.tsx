import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nodus — Deal Tracker, Auto-CV & Katalog Talent Kreator Indonesia",
  description:
    "Kelola deal endorse lebih rapi dan ubah riwayat kerja sama brand menjadi CV publik & katalog talent terverifikasi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}