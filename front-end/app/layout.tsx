import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Abricot – Gestion de projets",
    template: "%s | Abricot",
  },
  description: "Abricot : gérez vos projets et vos tâches en équipe.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
