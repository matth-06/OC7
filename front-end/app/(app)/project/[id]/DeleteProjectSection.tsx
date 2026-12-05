"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { sendRequest } from "../../../lib/send-request";

type Props = { projectId: string; projectName: string };

/** Bouton « Supprimer le projet » avec étape de confirmation. */
export function DeleteProjectSection({ projectId, projectName }: Props) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    if (deleting) return;
    setError("");
    setDeleting(true);

    const failure = await sendRequest(
      `/api/projects/${encodeURIComponent(projectId)}`,
      "DELETE",
      "La suppression du projet a échoué. Veuillez réessayer."
    );

    setDeleting(false);
    if (failure) {
      setError(failure);
      setConfirming(false);
      return;
    }
    router.replace("/project");
    router.refresh();
  }

  return (
    <section className="pj-danger" aria-label="Suppression du projet">
      {confirming ? (
        <div className="pj-danger-confirm" role="group" aria-label="Confirmer la suppression">
          <p className="pj-danger-text">
            Supprimer « {projectName} » et toutes ses tâches ? Cette action est irréversible.
          </p>
          <div className="pj-danger-actions">
            <button
              type="button"
              className="pj-danger-btn pj-danger-btn-solid"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? "Suppression..." : "Oui, supprimer le projet"}
            </button>
            <button
              type="button"
              className="pj-danger-btn pj-danger-btn-cancel"
              onClick={() => setConfirming(false)}
              disabled={deleting}
              autoFocus
            >
              Annuler
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="pj-danger-btn"
          onClick={() => {
            setError("");
            setConfirming(true);
          }}
        >
          <Trash2 size={14} aria-hidden />
          Supprimer le projet
        </button>
      )}

      {error && (
        <p className="pj-danger-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
