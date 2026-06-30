import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { SESSION_COOKIE, initials } from "@/lib/auth";
import { findDemoUser, type DemoUser } from "@/lib/demo-users";

async function findUser(identifier: string): Promise<DemoUser | null> {
  try {
    const user = identifier.includes("@")
      ? await db.user.findUnique({ where: { email: identifier } })
      : await db.user.findUnique({ where: { username: identifier } });
    if (user) {
      return {
        id: user.id,
        username: user.username,
        email: user.email,
        password: user.password,
        name: user.name,
        role: user.role,
        avatarUrl: user.avatarUrl ?? null,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  let body: { email?: string; username?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const identifier = (body.username ?? body.email)?.trim().toLowerCase();
  const password = body.password;
  if (!identifier || !password) {
    return NextResponse.json(
      { error: "Username/email and password are required" },
      { status: 400 },
    );
  }

  let user = await findUser(identifier);
  if (!user) {
    user = await findDemoUser(identifier);
  }

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const res = NextResponse.json({
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name,
      role: user.role,
      initials: initials(user.name),
      avatarUrl: user.avatarUrl,
    },
  });
  res.cookies.set(SESSION_COOKIE, user.id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
