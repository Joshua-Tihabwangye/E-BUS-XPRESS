import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RoleKey, User } from "@/types/domain";
import { DEMO_USERS } from "@/services/seed/users";

interface AuthState {
  user: User | null;
  login: (email: string, password: string) => User | null;
  logout: () => void;
  switchRole: (role: RoleKey) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      login: (email: string, _password: string) => {
        const found = DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!found) return null;
        const user: User = { ...found, lastLoginAt: new Date().toISOString() };
        set({ user });
        return user;
      },
      logout: () => set({ user: null }),
      switchRole: (role: RoleKey) => {
        const current = get().user;
        if (!current) return;
        const found = DEMO_USERS.find((u) => u.email.toLowerCase() === current.email.toLowerCase() && u.role === role);
        if (found) {
          set({ user: { ...found, lastLoginAt: new Date().toISOString() } });
        }
      },
    }),
    { name: "ebus-auth" }
  )
);
