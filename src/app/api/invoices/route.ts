import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

const demoInvoices = [
  { id: "INV-2025-001", customer: "Acme Corporation", date: "2025-06-10", dueDate: "2025-07-10", amount: 45200, status: "Paid", items: 5, createdAt: new Date(), updatedAt: new Date() },
  { id: "INV-2025-002", customer: "Globex Inc", date: "2025-06-09", dueDate: "2025-07-09", amount: 28750, status: "Pending", items: 3, createdAt: new Date(), updatedAt: new Date() },
  { id: "INV-2025-003", customer: "Wayne Enterprises", date: "2025-06-08", dueDate: "2025-07-08", amount: 63100, status: "Paid", items: 8, createdAt: new Date(), updatedAt: new Date() },
  { id: "INV-2025-004", customer: "Stark Industries", date: "2025-06-07", dueDate: "2025-06-22", amount: 18900, status: "Overdue", items: 2, createdAt: new Date(), updatedAt: new Date() },
];

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    const items = await db.invoice.findMany({ orderBy: { createdAt: "asc" } });
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: demoInvoices });
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json();
  if (!body.customer || typeof body.amount !== "number") {
    return NextResponse.json({ error: "customer and amount required" }, { status: 400 });
  }

  try {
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
  } catch {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
