import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Page réduite à un message (chargement ou erreur), avec bouton retour pour les erreurs. */
export function ProjectMessage({ message, isError = true }: { message: string; isError?: boolean }) {
  if (!isError) {
    return (
      <main className="pj-page">
        <p className="pj-state" role="status">{message}</p>
      </main>
    );
  }

  return (
    <main className="pj-page">
      <div className="pj-container">
        <Link href="/project" className="pj-icon-button" aria-label="Retour aux projets">
          <ArrowLeft size={16} aria-hidden />
        </Link>
        <p className="pj-state pj-state-error" role="alert">
          {message}
        </p>
      </div>
    </main>
  );
}
