import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bayane Miguel Singcol — Développeur Odoo",
  description:
    "Développeur Python spécialisé sur l'ERP Odoo (v15→v17). Modules sur-mesure, intégrations API, déploiement Odoo.sh.",
  keywords: ["Odoo", "Python", "ERP", "Freelance", "PostgreSQL", "QWeb"],
  authors: [{ name: "Bayane Miguel Singcol" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
