import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const items = await db.invoice.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json();
  if (!body.customer || typeof body.amount !== "number") {
    return NextResponse.json({ error: "customer and amount required" }, { status: 400 });
  }
  const last = await db.invoice.findFirst({ orderBy: { createdAt: "desc" } });
  const nextNum = last ? Number(last.id.split("-").pop()) + 1 : 1;
  const id = body.id ?? `INV-${new Date().getFullYear()}-${String(nextNum).padStart(3, "0")}`;
  const today = new Date().toISOString().slice(0, 10);
  const due = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
  const invoice = await db.invoice.create({
    data: {
      id,
      customer: body.customer,
      date: body.date ?? today,
      dueDate: body.dueDate ?? due,
      amount: body.amount,
      status: body.status ?? "Pending",
      items: body.items ?? 1,
    },
  });
  return NextResponse.json({ invoice }, { status: 201 });
}
