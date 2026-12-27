import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import AnimationProvider from "../components/AnimationProvider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RuangPintar | Les Privat Bangil & Beji",
  description:
    "Layanan les privat untuk siswa SD, SMP, dan SMA. Belajar langsung di rumah bersama tutor berpengalaman di Bangil, Beji, dan sekitarnya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={manrope.variable}>
      <body className="min-h-screen flex flex-col antialiased">
        <AnimationProvider />
        {children}
      </body>
    </html>
  );
}
