"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useApi } from "../../../hooks/use-api";
import { sendRequest } from "../../../lib/send-request";
import { useCurrentUser } from "../../CurrentUserProvider";
import { EditProjectModal } from "../EditProjectModal";
import { UserChip } from "../ui";
import { buildTeam, getPermissions, getProjectRole } from "../utils";
import { AiTaskModal } from "./AiTaskModal";
import { CreateTaskModal } from "./CreateTaskModal";
import { DeleteProjectSection } from "./DeleteProjectSection";
import { EditTaskModal } from "./EditTaskModal";
import { ProjectMessage } from "./ProjectMessage";
import { TaskItem } from "./TaskItem";
import { TaskToolbar } from "./TaskToolbar";
import type { ApiProjectDetail, ApiTask, View } from "./types";
import "../projects.css";

function ProjectDetailContent() {
  const { id } = useParams<{ id: string }>();
  const { data, loading, error, reload } = useApi<{ project: ApiProjectDetail }>(
    `/api/projects/${encodeURIComponent(id)}`
  );
  const project = data?.project;
  const { user, loading: userLoading } = useCurrentUser();

  // Filtres et vue
  const [view, setView] = useState<View>("liste");
  const [status, setStatus] = useState("ALL");
  const [query, setQuery] = useState("");

  // Modales
  const [createOpen, setCreateOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [editProjectOpen, setEditProjectOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<ApiTask | null>(null);

  // Suppression d'une tâche
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  const tasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (project?.tasks ?? []).filter((t) => {
      if (status !== "ALL" && t.status !== status) return false;
      if (!q) return true;
      return [t.title, t.description ?? ""].some((s) => s.toLowerCase().includes(q));
    });
  }, [project, status, query]);

  if (loading || userLoading) {
    return <ProjectMessage message="Chargement du projet..." isError={false} />;
  }
  if (error || !project) {
    return <ProjectMessage message={error || "Projet introuvable."} />;
  }
  if (!user) {
    return <ProjectMessage message="Impossible de vérifier votre compte. Veuillez vous reconnecter." />;
  }

  // Rôle de l'utilisateur dans ce projet : ni admin ni contributeur = pas d'accès
  const role = getProjectRole(project, user.id);
  const can = getPermissions(role);

  if (!role) {
    return (
      <ProjectMessage message="Vous n’avez pas accès à ce projet. Seuls ses administrateurs et ses contributeurs peuvent le consulter." />
    );
  }

  const team = buildTeam(project.owner, project.members);
  const projectId = project.id;

  async function handleDeleteTask(task: ApiTask) {
    if (deletingId) return; // évite les doubles clics
    setActionError("");
    setDeletingId(task.id);

    const failure = await sendRequest(
      `/api/projects/${encodeURIComponent(projectId)}/tasks/${encodeURIComponent(task.id)}`,
      "DELETE",
      "La suppression a échoué. Veuillez réessayer."
    );

    setDeletingId(null);
    if (failure) setActionError(failure);
    else reload();
  }

  return (
    <main className="pj-page">
      <div className="pj-container">
        {/* En-tête */}
        <header className="pj-detail-header">
          <Link href="/project" className="pj-icon-button pj-back" aria-label="Retour aux projets">
            <ArrowLeft size={16} aria-hidden />
          </Link>

          <div className="pj-detail-heading">
            <h1 className="pj-title">
              {project.name}
              {can.editProject && (
                <button
                  type="button"
                  className="pj-link-button"
                  onClick={() => setEditProjectOpen(true)}
                >
                  Modifier
                </button>
              )}
            </h1>
            <p className="pj-subtitle">{project.description ?? "Aucune description"}</p>
          </div>

          {can.createTask && (
            <div className="pj-detail-actions">
              <button type="button" className="pj-btn pj-btn-dark" onClick={() => setCreateOpen(true)}>
                Créer une tâche
              </button>
              <button type="button" className="pj-btn pj-btn-accent" onClick={() => setAiOpen(true)}>
                <Sparkles size={14} aria-hidden />
                IA
              </button>
            </div>
          )}
        </header>

        {/* Contributeurs */}
        <section className="pj-contributors" aria-label="Contributeurs">
          <p className="pj-contributors-title">
            <strong>Contributeurs</strong>
            <span>
              {team.length} personne{team.length > 1 ? "s" : ""}
            </span>
          </p>
          <div className="pj-contributors-list">
            {team.map((m) => (
              <UserChip key={m.user.id} user={m.user} owner={m.isOwner} />
            ))}
          </div>
        </section>

        {/* Tâches */}
        <section className="pj-panel">
          <div className="pj-panel-header">
            <div>
              <h2 className="pj-panel-title">Tâches</h2>
              <p className="pj-panel-subtitle">Par ordre de priorité</p>
            </div>
            <TaskToolbar
              view={view}
              onViewChange={setView}
              status={status}
              onStatusChange={setStatus}
              query={query}
              onQueryChange={setQuery}
            />
          </div>

          {view === "liste" ? (
            <div className="pj-task-list">
              {actionError && (
                <p className="pj-state pj-state-error" role="alert">
                  {actionError}
                </p>
              )}
              {tasks.length > 0 ? (
                tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    projectId={projectId}
                    currentUser={user}
                    canComment={can.comment}
                    onEdit={can.editTask ? () => setEditingTask(task) : undefined}
                    onDelete={can.deleteTask ? () => handleDeleteTask(task) : undefined}
                    onCommentAdded={reload}
                  />
                ))
              ) : (
                <p className="pj-state">
                  {project.tasks.length === 0
                    ? "Ce projet n’a pas encore de tâche."
                    : "Aucune tâche ne correspond à votre recherche."}
                </p>
              )}
            </div>
          ) : (
            <p className="pj-state">La vue Calendrier sera bientôt disponible.</p>
          )}
        </section>

        {/* Suppression du projet (administrateurs uniquement) */}
        {can.deleteProject && (
          <DeleteProjectSection projectId={projectId} projectName={project.name} />
        )}
      </div>

      {/* Modales */}
      {can.editProject && editProjectOpen && (
        <EditProjectModal project={project} onClose={() => setEditProjectOpen(false)} onSaved={reload} />
      )}
      {can.createTask && aiOpen && (
        <AiTaskModal projectId={projectId} onClose={() => setAiOpen(false)} onCreated={reload} />
      )}
      {can.createTask && createOpen && (
        <CreateTaskModal
          projectId={projectId}
          members={team}
          onClose={() => setCreateOpen(false)}
          onCreated={reload}
        />
      )}
      {can.editTask && editingTask && (
        <EditTaskModal
          key={editingTask.id}
          projectId={projectId}
          task={editingTask}
          members={team}
          onClose={() => setEditingTask(null)}
          onSaved={reload}
        />
      )}
    </main>
  );
}

export default function ProjectDetailPage() {
  return (
    <Suspense fallback={<ProjectMessage message="Chargement du projet..." isError={false} />}>
      <ProjectDetailContent />
    </Suspense>
  );
}
