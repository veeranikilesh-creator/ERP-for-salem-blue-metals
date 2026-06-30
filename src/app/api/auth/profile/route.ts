import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireSession, initials } from "@/lib/auth";

const MAX_AVATAR_BYTES = 1_500_000;

export async function PATCH(req: Request) {
  const auth = await requireSession();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  let body: { name?: string; email?: string; avatarUrl?: string | null };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim().toLowerCase();
  const avatarUrl =
    body.avatarUrl === null || body.avatarUrl === "" ? null : body.avatarUrl?.trim();

  if (name === undefined && email === undefined && avatarUrl === undefined) {
    return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
  }
  if (email && !email.includes("@")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (avatarUrl) {
    if (!avatarUrl.startsWith("data:image/")) {
      return NextResponse.json({ error: "Avatar must be an image data URL" }, { status: 400 });
    }
    if (avatarUrl.length > MAX_AVATAR_BYTES) {
      return NextResponse.json({ error: "Avatar must be under 1.5 MB" }, { status: 413 });
    }
  }

  try {
    const updated = await db.user.update({
      where: { id: auth.user.id },
      data: {
        ...(name && { name }),
        ...(email && { email }),
        ...(avatarUrl !== undefined && { avatarUrl }),
      },
      select: { id: true, username: true, email: true, name: true, role: true, avatarUrl: true },
    });
    return NextResponse.json({
      user: { ...updated, initials: initials(updated.name) },
    });
  } catch {
    return NextResponse.json({ error: "Email already in use" }, { status: 409 });
  }
}
