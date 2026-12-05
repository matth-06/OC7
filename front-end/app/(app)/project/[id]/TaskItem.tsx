"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown, ChevronUp } from "lucide-react";
import { Avatar, StatusBadge, UserChip } from "../ui";
import { formatDate, fullName, type ApiUser } from "../utils";
import { CommentForm } from "./CommentForm";
import { TaskMenu } from "./TaskMenu";
import type { ApiTask } from "./types";

type Props = {
  task: ApiTask;
  projectId: string;
  currentUser: ApiUser;
  canComment: boolean;
  onEdit?: () => void; // absent = pas le droit de modifier
  onDelete?: () => void; // absent = pas le droit de supprimer
  onCommentAdded: () => void;
};

/** Carte d'une tâche : infos, menu d'actions et panneau de commentaires dépliable. */
export function TaskItem({
  task,
  projectId,
  currentUser,
  canComment,
  onEdit,
  onDelete,
  onCommentAdded,
}: Props) {
  const [open, setOpen] = useState(false);
  const panelId = `comments-${task.id}`;

  return (
    <article className="pj-task">
      <div className="pj-task-body">
        <div className="pj-task-main">
          <div className="pj-task-title-row">
            <h3 className="pj-task-title">{task.title}</h3>
            <StatusBadge status={task.status} />
          </div>
          <p className="pj-task-description">{task.description ?? "Aucune description"}</p>

          <p className="pj-task-meta">
            <span className="pj-task-meta-label">Échéance :</span>
            <CalendarDays size={14} aria-hidden />
            <span className="pj-task-meta-value">{formatDate(task.dueDate)}</span>
          </p>

          <div className="pj-task-meta">
            <span className="pj-task-meta-label">Assigné à :</span>
            {task.assignees.length > 0 ? (
              task.assignees.map((u) => <UserChip key={u.id} user={u} />)
            ) : (
              <span className="pj-task-meta-value">Personne</span>
            )}
          </div>
        </div>
        {(onEdit || onDelete) && (
          <TaskMenu taskTitle={task.title} onEdit={onEdit} onDelete={onDelete} />
        )}
      </div>

      <button
        type="button"
        className="pj-task-comments-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <span>Commentaires ({task.comments.length})</span>
        {open ? <ChevronDown size={16} aria-hidden /> : <ChevronUp size={16} aria-hidden />}
      </button>

      {open && (
        <div id={panelId} className="pj-comments-panel">
          <ul className="pj-comments">
            {task.comments.length === 0 ? (
              <li className="pj-comments-empty">Aucun commentaire.</li>
            ) : (
              task.comments.map((c) => (
                <li key={c.id} className="pj-comment">
                  <Avatar user={c.author} />
                  <div>
                    <p className="pj-comment-head">
                      <strong>{fullName(c.author)}</strong>
                      <span>{formatDate(c.createdAt, "")}</span>
                    </p>
                    <p className="pj-comment-text">{c.content}</p>
                  </div>
                </li>
              ))
            )}
          </ul>

          {canComment && (
            <CommentForm
              projectId={projectId}
              taskId={task.id}
              author={currentUser}
              onAdded={onCommentAdded}
            />
          )}
        </div>
      )}
    </article>
  );
}
