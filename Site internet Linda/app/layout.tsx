import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Association Femmes & Droit",
  description: "Association pour la défense des droits des avocates",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
