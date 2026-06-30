import { PrismaClient } from "@prisma/client";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const db = new PrismaClient();

type Snapshot = {
  users: Array<{
    id: string;
    username: string;
    email: string;
    password: string;
    name: string;
    role: string;
    createdAt: string | Date;
    updatedAt: string | Date;
  }>;
  invoices: Array<{
    id: string;
    customer: string;
    date: string;
    dueDate: string;
    amount: number;
    status: string;
    items: number;
    createdAt: string | Date;
    updatedAt: string | Date;
  }>;
  employees: Array<{
    id: string;
    name: string;
    role: string;
    department: string;
    email: string;
    status: string;
    joinDate: string;
    avatar: string;
    createdAt: string | Date;
    updatedAt: string | Date;
  }>;
  inventoryItems: Array<{
    id: string;
    name: string;
    category: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    reorderPoint: number;
    warehouse: string;
    status: string;
    createdAt: string | Date;
    updatedAt: string | Date;
  }>;
  purchaseOrders: Array<{
    id: string;
    vendor: string;
    status: string;
    notes: string | null;
    subtotal: number;
    tax: number;
    total: number;
    createdAt: string | Date;
    updatedAt: string | Date;
  }>;
  purchaseOrderItems: Array<{
    id: string;
    orderId: string;
    sku: string;
    name: string;
    quantity: number;
    unitPrice: number;
  }>;
};

const toDate = (v: string | Date) => (v instanceof Date ? v : new Date(v));

async function main() {
  const path = resolve(process.cwd(), "prisma", "snapshot.json");
  const snap = JSON.parse(readFileSync(path, "utf8")) as Snapshot;

  for (const u of snap.users) {
    await db.user.upsert({
      where: { id: u.id },
      update: {},
      create: { ...u, createdAt: toDate(u.createdAt), updatedAt: toDate(u.updatedAt) },
    });
  }
  for (const inv of snap.invoices) {
    await db.invoice.upsert({
      where: { id: inv.id },
      update: {},
      create: { ...inv, createdAt: toDate(inv.createdAt), updatedAt: toDate(inv.updatedAt) },
    });
  }
  for (const e of snap.employees) {
    await db.employee.upsert({
      where: { id: e.id },
      update: {},
      create: { ...e, createdAt: toDate(e.createdAt), updatedAt: toDate(e.updatedAt) },
    });
  }
  for (const i of snap.inventoryItems) {
    await db.inventoryItem.upsert({
      where: { id: i.id },
      update: {},
      create: { ...i, createdAt: toDate(i.createdAt), updatedAt: toDate(i.updatedAt) },
    });
  }
  for (const po of snap.purchaseOrders) {
    await db.purchaseOrder.upsert({
      where: { id: po.id },
      update: {},
      create: { ...po, createdAt: toDate(po.createdAt), updatedAt: toDate(po.updatedAt) },
    });
  }
  for (const poi of snap.purchaseOrderItems) {
    await db.purchaseOrderItem.upsert({
      where: { id: poi.id },
      update: {},
      create: poi,
    });
  }

  console.log("Imported:", {
    users: snap.users.length,
    invoices: snap.invoices.length,
    employees: snap.employees.length,
    inventoryItems: snap.inventoryItems.length,
    purchaseOrders: snap.purchaseOrders.length,
    purchaseOrderItems: snap.purchaseOrderItems.length,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
