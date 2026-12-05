import type { ApiMember, ApiUser } from "../utils";

/* ---- Format attendu de GET /api/projects/:id → { data: { project: {...} } } ---- */
export type ApiComment = { id: string; content: string; createdAt: string; author: ApiUser };

export type ApiTask = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  dueDate: string | null;
  assignees: ApiUser[];
  comments: ApiComment[];
};

export type ApiProjectDetail = {
  id: string;
  name: string;
  description: string | null;
  owner: ApiUser;
  members: ApiMember[]; // hors propriétaire
  tasks: ApiTask[];
  userRole?: string; // rôle de l'utilisateur connecté, si le back-end le renvoie
};

export type View = "liste" | "calendrier";
