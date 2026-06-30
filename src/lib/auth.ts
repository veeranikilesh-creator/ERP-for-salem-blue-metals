import { cookies } from "next/headers";
import { db } from "./db";
import { findDemoUserById } from "./demo-users";

export const SESSION_COOKIE = "erp_session";

export async function getSessionUser() {
  const store = await cookies();
  const userId = store.get(SESSION_COOKIE)?.value;
  if (!userId) return null;

  try {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { id: true, username: true, name: true, role: true, email: true, avatarUrl: true },
    });
    if (user) return user;
  } catch {
    // DB unavailable, fall through to demo
  }

  const demoUser = await findDemoUserById(userId);
  if (demoUser) {
    const { password: _, ...safe } = demoUser;
    return safe;
  }

  return null;
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) return { user: null, error: "Unauthorized", status: 401 } as const;
  if (user.role !== "admin" && user.role !== "superadmin") return { user, error: "Forbidden", status: 403 } as const;
  return { user, error: null, status: 200 } as const;
}

export async function requireSession() {
  const user = await getSessionUser();
  if (!user) return { user: null, error: "Unauthorized", status: 401 } as const;
  return { user, error: null, status: 200 } as const;
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]!.toUpperCase())
    .join("");
}
