/**
 * Envoie une requête d'action (POST, PUT, DELETE) vers une route /api.
 * Renvoie `null` si tout s'est bien passé, sinon le message d'erreur à afficher.
 */
export async function sendRequest(
  url: string,
  method: "POST" | "PUT" | "DELETE",
  fallbackMessage: string,
  body?: unknown
): Promise<string | null> {
  try {
    const response = await fetch(url, {
      method,
      ...(body !== undefined
        ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
        : {}),
    });

    if (!response.ok) {
      const result = (await response.json().catch(() => ({}))) as { message?: string };
      return result.message ?? fallbackMessage;
    }
    return null;
  } catch {
    return "Impossible de contacter le serveur.";
  }
}
