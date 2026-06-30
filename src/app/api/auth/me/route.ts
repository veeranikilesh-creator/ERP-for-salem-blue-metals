import { NextResponse } from "next/server";
import { getSessionUser, initials } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ user: null });
  return NextResponse.json({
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
}
