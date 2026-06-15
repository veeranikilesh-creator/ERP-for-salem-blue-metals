import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

function makeAvatar(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]!.toUpperCase())
    .join("");
}

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const items = await db.employee.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json();
  if (!body.name || !body.email || !body.role || !body.department) {
    return NextResponse.json({ error: "name, email, role, department required" }, { status: 400 });
  }
  const last = await db.employee.findFirst({ orderBy: { createdAt: "desc" } });
  const nextNum = last ? Number(last.id.split("-").pop()) + 1 : 1;
  const id = body.id ?? `EMP-${String(nextNum).padStart(3, "0")}`;
  const today = new Date().toISOString().slice(0, 10);
  try {
    const employee = await db.employee.create({
      data: {
        id,
        name: body.name,
        role: body.role,
        department: body.department,
        email: body.email,
        status: body.status ?? "Active",
        joinDate: body.joinDate ?? today,
        avatar: body.avatar ?? makeAvatar(body.name),
      },
    });
    return NextResponse.json({ employee }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Email already exists" }, { status: 409 });
  }
}
