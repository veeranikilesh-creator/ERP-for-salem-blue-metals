import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "superadmin" | "admin" | "manager" | "employee";

export type ERPScreen =
  | "dashboard"
  | "invoices"
  | "payments"
  | "expenses"
  | "budgets"
  | "employees"
  | "attendance"
  | "departments"
  | "hr-finance"
  | "hr-operations"
  | "hr-marketing"
  | "hr-service"
  | "hr-sales-team"
  | "hr-onboarding"
  | "inventory"
  | "warehouses"
  | "inventory-alerts"
  | "purchase-order"
  | "vendors"
  | "rfq"
  | "sales-orders"
  | "customers"
  | "quotations"
  | "work-orders"
  | "bom"
  | "quality-control"
  | "reports"
  | "user-dashboard"
  | "my-tasks"
  | "my-leaves"
  | "my-payslips"
  | "team-chat"
  | "manager-dashboard"
  | "team-overview"
  | "team-tasks"
  | "leave-approvals"
  | "admin-dashboard"
  | "daily-sales"
  | "cash-sales"
  | "credit-sales"
  | "purchase-expenses"
  | "cash-in-hand"
  | "credit-collection"
  | "leads"
  | "contacts"
  | "accounts"
  | "deals"
  | "activities"
  | "campaigns"
  | "tax-returns"
  | "stock"
  | "stock-alerts"
  | "payroll"
  | "work-orders-mfg"
  | "bom-mfg"
  | "dashboards"
  | "products"
  | "users"
  | "audit-log"
  | "settings";

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  name: string;
  role: UserRole;
  initials: string;
  avatarUrl?: string | null;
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
  updateCurrentUser: (patch: Partial<AuthUser>) => void;
}

const initialScreenFor = (role: UserRole): ERPScreen => {
  if (role === "superadmin") return "dashboard";
  if (role === "admin") return "admin-dashboard";
  if (role === "manager") return "manager-dashboard";
  return "user-dashboard";
};

const initialModuleFor = (role: UserRole): string => {
  if (role === "superadmin") return "Dashboard";
  if (role === "admin") return "Dashboard";
  if (role === "manager") return "Manager Dashboard";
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
      sidebarCollapsed: true,
      userRole: "superadmin",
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
      updateCurrentUser: (patch) =>
        set((state) =>
          state.currentUser ? { currentUser: { ...state.currentUser, ...patch } } : state,
        ),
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
      name: "erp-auth-v2",
      partialize: (state) => ({
        userRole: state.userRole,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    },
  ),
);
