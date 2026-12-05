"use client";

import { CalendarDays, CheckSquare, ChevronDown, Search } from "lucide-react";
import { STATUS_LABELS } from "../utils";
import type { View } from "./types";

type Props = {
  view: View;
  onViewChange: (view: View) => void;
  status: string;
  onStatusChange: (status: string) => void;
  query: string;
  onQueryChange: (query: string) => void;
};

/** Barre d'outils des tâches : vue Liste / Calendrier, filtre par statut, recherche. */
export function TaskToolbar({
  view,
  onViewChange,
  status,
  onStatusChange,
  query,
  onQueryChange,
}: Props) {
  return (
    <div className="pj-toolbar">
      <div className="pj-tabs" role="group" aria-label="Mode d’affichage">
        <button
          type="button"
          aria-pressed={view === "liste"}
          className={`pj-tab ${view === "liste" ? "pj-tab-active" : ""}`}
          onClick={() => onViewChange("liste")}
        >
          <CheckSquare size={14} aria-hidden /> Liste
        </button>
        <button
          type="button"
          aria-pressed={view === "calendrier"}
          className={`pj-tab ${view === "calendrier" ? "pj-tab-active" : ""}`}
          onClick={() => onViewChange("calendrier")}
        >
          <CalendarDays size={14} aria-hidden /> Calendrier
        </button>
      </div>

      <label className="pj-select">
        <span className="pj-sr-only">Filtrer par statut</span>
        <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="ALL">Statut</option>
          {Object.entries(STATUS_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} aria-hidden />
      </label>

      <label className="pj-search">
        <span className="pj-sr-only">Rechercher une tâche</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Rechercher une tâche"
        />
        <Search size={14} aria-hidden />
      </label>
    </div>
  );
}
