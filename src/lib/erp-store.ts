import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "admin" | "manager" | "user";

export type ERPScreen =
  | "dashboard"
  | "invoices"
  | "employees"
  | "inventory"
  | "purchase-order"
  | "user-dashboard"
  | "my-tasks"
  | "my-leaves"
  | "my-payslips"
  | "team-chat"
  | "manager-dashboard"
  | "team-overview"
  | "team-tasks"
  | "leave-approvals";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  name: string;
  role: UserRole;
  initials: string;
}

interface ERPState {
  activeScreen: ERPScreen;
  activeModule: string;
  sidebarCollapsed: boolean;
  userRole: UserRole;
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
  authChecked: boolean;
  setActiveScreen: (screen: ERPScreen) => void;
  setActiveModule: (module: string) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setUserRole: (role: UserRole) => void;
  login: (
    identifier: string,
    password: string,
  ) => Promise<{ ok: boolean; error?: string; role?: UserRole }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const initialScreenFor = (role: UserRole): ERPScreen => {
  if (role === "admin") return "dashboard";
  if (role === "manager") return "manager-dashboard";
  return "user-dashboard";
};

const initialModuleFor = (role: UserRole): string => {
  if (role === "admin") return "Dashboard";
  if (role === "manager") return "Team Dashboard";
  return "My Dashboard";
};

const applyUser = (user: AuthUser) => ({
  currentUser: user,
  isAuthenticated: true,
  authChecked: true,
  userRole: user.role,
  activeScreen: initialScreenFor(user.role),
  activeModule: initialModuleFor(user.role),
});

export const useERPStore = create<ERPState>()(
  persist(
    (set) => ({
      activeScreen: "dashboard",
      activeModule: "Dashboard",
      sidebarCollapsed: false,
      userRole: "admin",
      currentUser: null,
      isAuthenticated: false,
      authChecked: false,
      setActiveScreen: (screen) => set({ activeScreen: screen }),
      setActiveModule: (module) => set({ activeModule: module }),
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      setUserRole: (role) =>
        set({
          userRole: role,
          activeScreen: initialScreenFor(role),
          activeModule: initialModuleFor(role),
        }),
      login: async (identifier, password) => {
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: identifier, email: identifier, password }),
          });
          const data = await res.json();
          if (!res.ok) {
            return { ok: false, error: data.error ?? "Login failed" };
          }
          set(applyUser(data.user));
          return { ok: true, role: data.user.role as UserRole };
        } catch {
          return { ok: false, error: "Network error. Please try again." };
        }
      },
      logout: async () => {
        try {
          await fetch("/api/auth/logout", { method: "POST" });
        } catch {
          /* ignore */
        }
        set({
          currentUser: null,
          isAuthenticated: false,
          authChecked: true,
          activeScreen: "dashboard",
          activeModule: "Dashboard",
        });
      },
      refreshSession: async () => {
        try {
          const res = await fetch("/api/auth/me", { cache: "no-store" });
          const data = await res.json();
          if (data.user) {
            set(applyUser(data.user));
          } else {
            set({
              currentUser: null,
              isAuthenticated: false,
              authChecked: true,
            });
            useERPStore.persist.clearStorage();
          }
        } catch {
          set({ authChecked: true });
        }
      },
    }),
    {
      name: "erp-auth",
      partialize: (state) => ({
        userRole: state.userRole,
      }),
    },
  ),
);
