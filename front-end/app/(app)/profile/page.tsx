"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser, type CurrentUser } from "../CurrentUserProvider";
import "./profile.css";

type Feedback = { type: "success" | "error"; text: string } | null;

type ApiResult = { message?: string; data?: { errors?: { message?: string }[] } };

/** Renvoie le message d'erreur le plus précis (erreur de validation si présente). */
function errorMessage(result: ApiResult, fallback: string) {
  return result.data?.errors?.[0]?.message ?? result.message ?? fallback;
}

async function sendJson(url: string, body: unknown) {
  const response = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = (await response.json().catch(() => ({}))) as ApiResult;
  return { ok: response.ok, result };
}

/* Le back-end stocke un seul champ `name` : « Prénom Nom ». */
function splitName(name: string) {
  const [firstName = "", ...rest] = name.trim().split(/\s+/);
  return { firstName, lastName: rest.join(" ") };
}

function ProfileForm({ user }: { user: CurrentUser }) {
  const router = useRouter();
  const { updateUser } = useCurrentUser();
  const initial = splitName(user.name);

  const [displayName, setDisplayName] = useState(user.name);
  const [lastName, setLastName] = useState(initial.lastName);
  const [firstName, setFirstName] = useState(initial.firstName);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setSaving(true);

    const name = `${firstName.trim()} ${lastName.trim()}`.trim();

    try {
      const profile = await sendJson("/api/profile", {
        name,
        email: email.trim(),
        // Le mot de passe n'est envoyé que s'il a été saisi
        ...(password ? { password } : {}),
      });
      if (!profile.ok) {
        setFeedback({
          type: "error",
          text: errorMessage(profile.result, "La modification a échoué. Veuillez réessayer."),
        });
        return;
      }

      setDisplayName(name);
      updateUser({ name, email: email.trim() });
      setPassword("");
      setFeedback({ type: "success", text: "Vos informations ont été mises à jour." });
      router.refresh();
    } catch {
      setFeedback({ type: "error", text: "Impossible de contacter le serveur." });
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    setLogoutError("");
    setLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });

      if (!response.ok) {
        setLogoutError("La déconnexion a échoué. Veuillez réessayer.");
        return;
      }

      // Rechargement complet : vide l'utilisateur gardé en mémoire côté client
      window.location.replace("/login");
    } catch {
      setLogoutError("Impossible de contacter le serveur.");
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <section className="profile-card">
      <h1 className="profile-title">Mon compte</h1>
      <p className="profile-subtitle">{displayName}</p>

      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="profile-field">
          <label htmlFor="profile-lastname">Nom</label>
          <input
            id="profile-lastname"
            type="text"
            autoComplete="family-name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div className="profile-field">
          <label htmlFor="profile-firstname">Prénom</label>
          <input
            id="profile-firstname"
            type="text"
            autoComplete="given-name"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div className="profile-field">
          <label htmlFor="profile-email">Email</label>
          <input
            id="profile-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="profile-field">
          <label htmlFor="profile-password">Mot de passe</label>
          <input
            id="profile-password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••••"
            aria-describedby="profile-password-hint"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p id="profile-password-hint" className="profile-hint">
            Laissez vide pour conserver votre mot de passe actuel.
          </p>
        </div>

        {feedback && (
          <p
            className={`profile-feedback profile-feedback-${feedback.type}`}
            role={feedback.type === "error" ? "alert" : "status"}
          >
            {feedback.text}
          </p>
        )}

        <div className="profile-actions">
          <button type="submit" className="profile-btn profile-btn-dark" disabled={saving}>
            {saving ? "Enregistrement..." : "Modifier les informations"}
          </button>

          <button
            type="button"
            className="profile-btn profile-btn-outline"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "Déconnexion..." : "Se déconnecter"}
          </button>
        </div>

        {logoutError && (
          <p className="profile-feedback profile-feedback-error" role="alert">
            {logoutError}
          </p>
        )}
      </form>
    </section>
  );
}

export default function ProfilePage() {
  const { user, loading, error } = useCurrentUser();

  return (
    <div className="profile-page">
      <div className="profile-container">
        {loading ? (
          <p className="profile-state" role="status">Chargement de votre compte...</p>
        ) : error || !user ? (
          <p className="profile-state profile-state-error" role="alert">
            {error || "Impossible de charger votre compte."}
          </p>
        ) : (
          <ProfileForm key={user.id} user={user} />
        )}
      </div>
    </div>
  );
}