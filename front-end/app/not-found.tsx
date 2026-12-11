import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./not-found.css";

export const metadata: Metadata = {
  title: "Page introuvable",
};

/**
 * Page 404 globale : affichée pour toute URL inconnue
 * ou lorsqu'une page appelle notFound().
 */
export default function NotFound() {
  return (
    <div className="nf-layout">
      <header className="nf-header">
        <Link href="/dashboard" className="nf-logo" aria-label="Abricot – retour à l'accueil">
          <Image src="/images/logo.svg" alt="Abricot" width={100} height={33} priority />
        </Link>
      </header>

      <main className="nf-page" aria-labelledby="nf-title">
        <section className="nf-card">
          <p className="nf-code" aria-hidden="true">404</p>

          <h1 id="nf-title" className="nf-title">
            Page introuvable
          </h1>

          <p className="nf-text">
            La page que vous cherchez n&apos;existe pas, a été déplacée ou n&apos;est plus
            disponible.
          </p>

          <div className="nf-help">
            <h2 className="nf-help-title">Pour revenir à l&apos;accueil :</h2>
            <ol className="nf-steps">
              <li>
                Cliquez sur le bouton <strong>« Retour à l&apos;accueil »</strong> ci-dessous.
              </li>
              <li>
                Ou cliquez sur le <strong>logo Abricot</strong> en haut à gauche de la page.
              </li>
              <li>
                Si vous avez saisi l&apos;adresse à la main, vérifiez qu&apos;elle ne contient
                pas de faute de frappe.
              </li>
              <li>
                Si vous n&apos;êtes pas connecté, utilisez le bouton{" "}
                <strong>« Se connecter »</strong> pour accéder à votre tableau de bord.
              </li>
            </ol>
          </div>

          <div className="nf-actions">
            <Link href="/dashboard" className="nf-btn nf-btn-dark">
              Retour à l&apos;accueil
            </Link>
            <Link href="/login" className="nf-btn nf-btn-outline">
              Se connecter
            </Link>
          </div>
        </section>
      </main>

      <footer className="nf-footer">
        <Image src="/images/logoB.svg" alt="Abricot" width={70} height={23} />
        <p className="nf-copyright">Abricot 2025</p>
      </footer>
    </div>
  );
}
