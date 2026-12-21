import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { DESCRIPTION, NOM_COMPLET, TITRE_PAGE, urlSite } from "@/lib/site";
import "./globals.css";

// Polices hébergées sur le site lui-même : pas d'appel à Google au chargement, affichage plus rapide.
const sora = localFont({
  src: "./polices/sora-latin.woff2",
  weight: "600 800",
  variable: "--police-sora",
  display: "swap",
});

const inter = localFont({
  src: "./polices/inter-latin.woff2",
  weight: "400 700",
  variable: "--police-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: urlSite(),
  title: TITRE_PAGE,
  description: DESCRIPTION,
  applicationName: NOM_COMPLET,
  authors: [{ name: NOM_COMPLET }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: NOM_COMPLET,
    title: TITRE_PAGE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITRE_PAGE,
    description: DESCRIPTION,
  },
  // Code de vérification Google Search Console, lu depuis Vercel.
  // Pas un secret : Google l'affiche dans le code de la page. Absent = pas de balise.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#fbf7f1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sora.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
