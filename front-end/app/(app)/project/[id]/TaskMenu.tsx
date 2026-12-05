"use client";

import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";

type Props = {
  taskTitle: string;
  onEdit?: () => void; // absent = pas le droit de modifier
  onDelete?: () => void; // absent = pas le droit de supprimer
};

/** Menu « … » d'une tâche : se ferme au clic extérieur ou avec Échap. */
export function TaskMenu({ taskTitle, onEdit, onDelete }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="pj-menu" ref={ref}>
      <button
        type="button"
        className="pj-icon-button"
        aria-label={`Actions pour la tâche ${taskTitle}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <MoreHorizontal size={16} aria-hidden />
      </button>
      {open && (
        <div className="pj-menu-list" role="menu">
          {onEdit && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onEdit();
              }}
            >
              Modifier
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              role="menuitem"
              className="pj-menu-danger"
              onClick={() => {
                setOpen(false);
                onDelete();
              }}
            >
              Supprimer
            </button>
          )}
        </div>
      )}
    </div>
  );
}
