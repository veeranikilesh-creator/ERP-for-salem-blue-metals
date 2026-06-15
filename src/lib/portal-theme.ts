import type { UserRole } from "./erp-store";

export type PortalAccent = {
  role: UserRole;
  label: string;
  text: string;
  bg: string;
  border: string;
  glow: string;
  ring: string;
  badge: string;
  vline: string;
  gradient: string;
};

export const portalAccents: Record<UserRole, PortalAccent> = {
  admin: {
    role: "admin",
    label: "Admin",
    text: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    glow: "shadow-[0_0_15px_rgba(245,158,11,0.15)]",
    ring: "focus:ring-1 focus:ring-amber-500",
    badge:
      "font-mono text-xs bg-amber-950/50 text-amber-300 px-2 py-1 rounded border border-amber-800/40",
    vline: "bg-amber-400",
    gradient: "from-amber-500/20 via-amber-500/0 to-transparent",
  },
  manager: {
    role: "manager",
    label: "Manager",
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    glow: "shadow-[0_0_15px_rgba(52,211,153,0.15)]",
    ring: "focus:ring-1 focus:ring-emerald-500",
    badge:
      "font-mono text-xs bg-emerald-950/50 text-emerald-300 px-2 py-1 rounded border border-emerald-800/40",
    vline: "bg-emerald-400",
    gradient: "from-emerald-500/20 via-emerald-500/0 to-transparent",
  },
  user: {
    role: "user",
    label: "User",
    text: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/30",
    glow: "shadow-[0_0_15px_rgba(129,140,248,0.15)]",
    ring: "focus:ring-1 focus:ring-indigo-500",
    badge:
      "font-mono text-xs bg-indigo-950/50 text-indigo-300 px-2 py-1 rounded border border-indigo-800/40",
    vline: "bg-indigo-400",
    gradient: "from-indigo-500/20 via-indigo-500/0 to-transparent",
  },
};

export function getAccent(role: UserRole | undefined | null): PortalAccent {
  return portalAccents[role ?? "user"] ?? portalAccents.user;
}
