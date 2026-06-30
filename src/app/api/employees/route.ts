import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, requireSession } from "@/lib/auth";

function makeAvatar(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]!.toUpperCase())
    .join("");
}

const demoEmployees = [
  { id: "EMP-005", name: "Priya Patel", role: "Sales Director", department: "Sales", email: "priya.p@company.com", status: "Active", joinDate: "2019-11-01", avatar: "PP", createdAt: new Date(), updatedAt: new Date() },
  { id: "EMP-003", name: "Emily Rodriguez", role: "HR Manager", department: "Human Resources", email: "emily.r@company.com", status: "Active", joinDate: "2020-07-22", avatar: "ER", createdAt: new Date(), updatedAt: new Date() },
  { id: "EMP-001", name: "Sarah Chen", role: "VP of Engineering", department: "Engineering", email: "sarah.chen@company.com", status: "Active", joinDate: "2021-03-15", avatar: "SC", createdAt: new Date(), updatedAt: new Date() },
  { id: "EMP-006", name: "James Wilson", role: "Production Manager", department: "Manufacturing", email: "james.w@company.com", status: "Active", joinDate: "2021-08-14", avatar: "JW", createdAt: new Date(), updatedAt: new Date() },
  { id: "EMP-002", name: "Marcus Johnson", role: "Senior Accountant", department: "Finance", email: "marcus.j@company.com", status: "Active", joinDate: "2022-01-10", avatar: "MJ", createdAt: new Date(), updatedAt: new Date() },
  { id: "EMP-007", name: "Lisa Thompson", role: "Financial Analyst", department: "Finance", email: "lisa.t@company.com", status: "Active", joinDate: "2022-09-20", avatar: "LT", createdAt: new Date(), updatedAt: new Date() },
  { id: "EMP-008", name: "Robert Garcia", role: "Inventory Controller", department: "Inventory", email: "robert.g@company.com", status: "Active", joinDate: "2023-02-13", avatar: "RG", createdAt: new Date(), updatedAt: new Date() },
  { id: "EMP-004", name: "David Kim", role: "Supply Chain Analyst", department: "Procurement", email: "david.k@company.com", status: "On Leave", joinDate: "2023-05-08", avatar: "DK", createdAt: new Date(), updatedAt: new Date() },
];

export async function GET() {
  const auth = await requireSession();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    const items = await db.employee.findMany({ orderBy: { joinDate: "asc" } });
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: demoEmployees });
  }
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const body = await req.json();
  if (!body.name || !body.email || !body.role || !body.department) {
    return NextResponse.json({ error: "name, email, role, department required" }, { status: 400 });
  }

  try {
    const last = await db.employee.findFirst({ orderBy: { createdAt: "desc" } });
    const nextNum = last ? Number(last.id.split("-").pop()) + 1 : 1;
    const id = body.id ?? `EMP-${String(nextNum).padStart(3, "0")}`;
    const today = new Date().toISOString().slice(0, 10);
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
    return NextResponse.json({ error: "Database unavailable or email already exists" }, { status: 503 });
  }
}
