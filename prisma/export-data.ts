import { PrismaClient } from "@prisma/client";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const db = new PrismaClient();

async function main() {
  const [users, invoices, employees, inventoryItems, purchaseOrders, purchaseOrderItems] =
    await Promise.all([
      db.user.findMany(),
      db.invoice.findMany(),
      db.employee.findMany(),
      db.inventoryItem.findMany(),
      db.purchaseOrder.findMany(),
      db.purchaseOrderItem.findMany(),
    ]);

  const snapshot = {
    exportedAt: new Date().toISOString(),
    counts: {
      users: users.length,
      invoices: invoices.length,
      employees: employees.length,
      inventoryItems: inventoryItems.length,
      purchaseOrders: purchaseOrders.length,
      purchaseOrderItems: purchaseOrderItems.length,
    },
    users,
    invoices,
    employees,
    inventoryItems,
    purchaseOrders,
    purchaseOrderItems,
  };

  const out = resolve(process.cwd(), "prisma", "snapshot.json");
  writeFileSync(out, JSON.stringify(snapshot, null, 2));
  console.log("Wrote", out);
  console.log("Counts:", snapshot.counts);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
