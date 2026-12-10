"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { useApi } from "../hooks/use-api";

export type CurrentUser = { id: string; email: string; name: string };

type CurrentUserContextValue = {
  user: CurrentUser | null;
  loading: boolean;
  error: string;
  /** Met à jour l'utilisateur affiché partout (header, tableau de bord…) sans recharger. */
  updateUser: (patch: Partial<CurrentUser>) => void;
};

const CurrentUserContext = createContext<CurrentUserContextValue | null>(null);

/**
 * Charge l'utilisateur connecté UNE seule fois (GET /api/profile)
 * et le partage avec toutes les pages du groupe (app).
 */
export function CurrentUserProvider({ children }: { children: ReactNode }) {
  const { data, loading, error } = useApi<{ user: CurrentUser }>("/api/profile");
  // Le patch est rattaché à l'id de l'utilisateur pour ne jamais "fuir" sur un autre compte
  const [patch, setPatch] = useState<{ userId: string; values: Partial<CurrentUser> } | null>(null);

  const value = useMemo<CurrentUserContextValue>(
    () => ({
      user: data?.user
        ? { ...data.user, ...(patch?.userId === data.user.id ? patch.values : {}) }
        : null,
      loading,
      error,
      updateUser: (next) => {
        const userId = data?.user?.id;
        if (!userId) return;
        setPatch((prev) => ({
          userId,
          values: { ...(prev?.userId === userId ? prev.values : {}), ...next },
        }));
      },
    }),
    [data, patch, loading, error]
  );

  return <CurrentUserContext.Provider value={value}>{children}</CurrentUserContext.Provider>;
}

export function useCurrentUser() {
  const context = useContext(CurrentUserContext);
  if (!context) {
    throw new Error("useCurrentUser doit être utilisé dans <CurrentUserProvider>.");
  }
  return context;
}
