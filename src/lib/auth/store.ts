import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { RoleKey, User } from "@/types/domain";
import {
  apiPost,
  clearTokens,
  getAccessToken,
  setAccessToken,
  setRefreshToken,
} from "@/services/api/client";
import { ENDPOINTS } from "@/services/api/endpoints";
import type { LoginResponse, AdminProfile } from "@/services/api/types";

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<boolean>;
  clearError: () => void;
}

function mapProfileToUser(profile: AdminProfile): User {
  // Use the first role as the primary role for navigation/permission checks.
  const primaryRole = (profile.roles[0] as RoleKey) ?? "system_operator";
  return {
    id: profile.id,
    name: profile.name,
    email: profile.email,
    role: primaryRole,
    roles: profile.roles,
    permissions: profile.permissions,
    department: profile.department,
    active: true,
    lastLoginAt: profile.lastLoginAt,
  };
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await apiPost<LoginResponse>(ENDPOINTS.auth.adminLogin, {
            email,
            password,
          });
          setAccessToken(response.accessToken);
          setRefreshToken(response.refreshToken);
          const user = mapProfileToUser({
            id: response.userId,
            email: response.email,
            name: response.name,
            roles: response.roles,
            permissions: response.permissions,
          });
          set({ user, isLoading: false });
          return user;
        } catch (err) {
          const message = (err as { message?: string }).message ?? "Login failed";
          set({ user: null, isLoading: false, error: message });
          return null;
        }
      },

      logout: async () => {
        const refreshToken = localStorage.getItem("ebx-admin-refresh-token");
        try {
          if (refreshToken) {
            await apiPost(ENDPOINTS.auth.logout, { refreshToken });
          }
        } catch {
          // Ignore logout errors; still clear local state.
        } finally {
          clearTokens();
          set({ user: null, error: null });
        }
      },

      restoreSession: async () => {
        const token = getAccessToken();
        if (!token) {
          set({ user: null });
          return false;
        }
        try {
          const profile = await apiPost<AdminProfile>(ENDPOINTS.auth.refresh, {
            refreshToken: localStorage.getItem("ebx-admin-refresh-token") ?? "",
          });
          if ("accessToken" in profile && typeof profile.accessToken === "string") {
            setAccessToken(profile.accessToken);
          }
          const user = mapProfileToUser(profile);
          set({ user, error: null });
          return true;
        } catch {
          clearTokens();
          set({ user: null });
          return false;
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "ebus-auth",
      partialize: (state) => ({ user: state.user }),
    }
  )
);
