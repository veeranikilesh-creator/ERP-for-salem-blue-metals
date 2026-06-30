import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

type LineItem = { sku?: string; name?: string; quantity?: number; unitPrice?: number };

const demoOrders = [
  { id: "PO-2025-001", vendor: "SteelCorp Industries", status: "approved", notes: null, subtotal: 34200, tax: 2736, total: 36936, items: [], createdAt: new Date(), updatedAt: new Date() },
  { id: "PO-2025-002", vendor: "Amazon Web Services", status: "paid", notes: null, subtotal: 8750, tax: 700, total: 9450, items: [], createdAt: new Date(), updatedAt: new Date() },
];

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    const orders = await db.purchaseOrder.findMany({
      orderBy: { createdAt: "asc" },
      include: { items: true },
    });
    return NextResponse.json({ orders });
  } catch {
    return NextResponse.json({ orders: demoOrders });
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json();
  if (!body.vendor) {
    return NextResponse.json({ error: "vendor is required" }, { status: 400 });
  }

  try {
    const items: LineItem[] = Array.isArray(body.items) ? body.items : [];
    const subtotal = items.reduce((sum, it) => sum + (it.quantity ?? 0) * (it.unitPrice ?? 0), 0);
    const taxRate = typeof body.taxRate === "number" ? body.taxRate : 0.08;
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    const last = await db.purchaseOrder.findFirst({ orderBy: { createdAt: "desc" } });
    const nextNum = last ? Number(last.id.split("-").pop()) + 1 : 1;
    const id = body.id ?? `PO-${new Date().getFullYear()}-${String(nextNum).padStart(3, "0")}`;

    const order = await db.purchaseOrder.create({
      data: {
        id,
        vendor: body.vendor,
        status: body.status ?? "draft",
        notes: body.notes ?? null,
        subtotal,
        tax,
        total,
        items: {
          create: items.map((it) => ({
            sku: it.sku ?? "",
            name: it.name ?? "",
            quantity: it.quantity ?? 1,
            unitPrice: it.unitPrice ?? 0,
          })),
        },
      },
      include: { items: true },
    });
    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
