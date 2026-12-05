"use client";

import { useState } from "react";
import { sendRequest } from "../../../lib/send-request";
import { Avatar } from "../ui";
import type { ApiUser } from "../utils";

type Props = {
  projectId: string;
  taskId: string;
  author: ApiUser;
  onAdded: () => void;
};

export function CommentForm({ projectId, taskId, author, onAdded }: Props) {
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = content.trim();
    if (!text || sending) return;

    setError("");
    setSending(true);

    const failure = await sendRequest(
      `/api/projects/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(taskId)}/comments`,
      "POST",
      "Le commentaire n’a pas pu être ajouté. Veuillez réessayer.",
      { content: text }
    );

    setSending(false);
    if (failure) {
      setError(failure);
      return;
    }
    setContent("");
    onAdded();
  }

  return (
    <form className="pj-comment-form" onSubmit={handleSubmit}>
      <Avatar user={author} />
      <input
        type="text"
        value={content}
        maxLength={1000}
        placeholder="Ajouter un commentaire..."
        aria-label="Ajouter un commentaire"
        disabled={sending}
        onChange={(e) => setContent(e.target.value)}
      />
      <button type="submit" className="pj-comment-send" disabled={sending || !content.trim()}>
        {sending ? "Envoi..." : "Envoyer"}
      </button>
      {error && (
        <p className="pj-comment-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
