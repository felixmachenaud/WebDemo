import type { ReactNode } from "react";
import type { Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata = {
  title: "Conciergerie Pratique",
  description:
    "Conciergerie de biens immobiliers : gestion, accueil et services pour vos locations.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        <main className="min-h-screen pt-20">{children}</main>
      </body>
    </html>
  );
}
