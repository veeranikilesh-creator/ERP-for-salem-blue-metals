import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  invoices,
  employees,
  inventoryItems,
} from "../src/lib/erp-data";

const db = new PrismaClient();

async function main() {
  // Users
  const users = [
    {
      username: "superadmin",
      email: "superadmin@sasha-erp.local",
      name: "Sasha Super Admin",
      role: "superadmin",
      password: "superadmin123",
    },
    {
      username: "admin",
      email: "admin@sasha-erp.local",
      name: "Sasha Admin",
      role: "admin",
      password: "admin123",
    },
    {
      username: "manager",
      email: "manager@sasha-erp.local",
      name: "Maya Manager",
      role: "manager",
      password: "manager123",
    },
    {
      username: "employee",
      email: "employee@sasha-erp.local",
      name: "John Doe",
      role: "employee",
      password: "employee123",
    },
  ];

  for (const u of users) {
    const hashed = await bcrypt.hash(u.password, 10);
    await db.user.upsert({
      where: { username: u.username },
      update: { password: hashed, name: u.name, role: u.role, email: u.email },
      create: {
        username: u.username,
        email: u.email,
        name: u.name,
        role: u.role,
        password: hashed,
      },
    });
    console.log(`seeded ${u.role}: ${u.username} / ${u.password}`);
  }

  // Invoices
  for (const inv of invoices) {
    await db.invoice.upsert({
      where: { id: inv.id },
      update: {},
      create: {
        id: inv.id,
        customer: inv.customer,
        date: inv.date,
        dueDate: inv.dueDate,
        amount: inv.amount,
        status: inv.status,
        items: inv.items,
      },
    });
  }
  console.log(`seeded ${invoices.length} invoices`);

  // Employees
  for (const emp of employees) {
    await db.employee.upsert({
      where: { id: emp.id },
      update: {},
      create: {
        id: emp.id,
        name: emp.name,
        role: emp.role,
        department: emp.department,
        email: emp.email,
        status: emp.status,
        joinDate: emp.joinDate,
        avatar: emp.avatar,
      },
    });
  }
  console.log(`seeded ${employees.length} employees`);

  // Inventory
  for (const item of inventoryItems) {
    await db.inventoryItem.upsert({
      where: { id: item.id },
      update: {},
      create: {
        id: item.id,
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        unit: item.unit,
        unitPrice: item.unitPrice,
        reorderPoint: item.reorderPoint,
        warehouse: item.warehouse,
        status: item.status,
      },
    });
  }
  console.log(`seeded ${inventoryItems.length} inventory items`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
