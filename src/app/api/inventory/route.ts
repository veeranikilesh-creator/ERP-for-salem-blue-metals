import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

function computeStatus(qty: number, reorder: number) {
  if (qty <= 0) return "Out of Stock";
  if (qty <= reorder) return "Low Stock";
  return "In Stock";
}

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const items = await db.inventoryItem.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json();
  if (!body.name || !body.category || typeof body.unitPrice !== "number") {
    return NextResponse.json({ error: "name, category, unitPrice required" }, { status: 400 });
  }
  const last = await db.inventoryItem.findFirst({ orderBy: { createdAt: "desc" } });
  const nextNum = last ? Number(last.id.split("-").pop()) + 1 : 1;
  const id = body.id ?? `SKU-${String(nextNum).padStart(3, "0")}`;
  const quantity = body.quantity ?? 0;
  const reorderPoint = body.reorderPoint ?? 0;
  const item = await db.inventoryItem.create({
    data: {
      id,
      name: body.name,
      category: body.category,
      quantity,
      unit: body.unit ?? "pcs",
      unitPrice: body.unitPrice,
      reorderPoint,
      warehouse: body.warehouse ?? "Warehouse A",
      status: body.status ?? computeStatus(quantity, reorderPoint),
    },
  });
  return NextResponse.json({ item }, { status: 201 });
}
