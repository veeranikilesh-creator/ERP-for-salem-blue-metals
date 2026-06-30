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

const orangeAccent = {
  text: "text-brand",
  bg: "bg-brand-soft",
  border: "border-brand",
  glow: "brand-glow",
  ring: "focus:ring-2 focus:ring-[color:var(--brand)]",
  badge:
    "font-mono text-xs bg-brand-soft text-brand px-2 py-1 rounded border border-brand",
  vline: "bg-brand",
  gradient: "from-[color:var(--brand)]/20 via-[color:var(--brand)]/0 to-transparent",
};

export const portalAccents: Record<UserRole, PortalAccent> = {
  admin: { role: "admin", label: "Admin", ...orangeAccent },
  manager: { role: "manager", label: "Manager", ...orangeAccent },
  user: { role: "user", label: "User", ...orangeAccent },
};

export function getAccent(role: UserRole | undefined | null): PortalAccent {
  return portalAccents[role ?? "user"] ?? portalAccents.user;
}
