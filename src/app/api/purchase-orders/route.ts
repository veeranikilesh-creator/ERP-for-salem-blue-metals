import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

type LineItem = { sku?: string; name?: string; quantity?: number; unitPrice?: number };

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const orders = await db.purchaseOrder.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });
  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json();
  if (!body.vendor) {
    return NextResponse.json({ error: "vendor is required" }, { status: 400 });
  }
  const items: LineItem[] = Array.isArray(body.items) ? body.items : [];
  const subtotal = items.reduce(
    (sum, it) => sum + (it.quantity ?? 0) * (it.unitPrice ?? 0),
    0,
  );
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
}
