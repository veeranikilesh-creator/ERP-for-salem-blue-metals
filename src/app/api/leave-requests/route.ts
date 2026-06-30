import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";

function daysBetween(from: string, to: string) {
  const a = new Date(from);
  const b = new Date(to);
  const ms = b.getTime() - a.getTime();
  return Math.max(1, Math.floor(ms / (1000 * 60 * 60 * 24)) + 1);
}

const demoLeaveRequests = [
  { id: "LV-001", reqNo: "LV-409", userId: "demo-employee", userName: "Employee User", type: "Casual", fromDate: "2025-06-20", toDate: "2025-06-21", days: 2, status: "Pending", notes: "Family event", createdAt: new Date(), updatedAt: new Date() },
  { id: "LV-002", reqNo: "LV-408", userId: "demo-manager", userName: "Manager User", type: "Sick", fromDate: "2025-06-15", toDate: "2025-06-16", days: 2, status: "Approved", notes: "Medical appointment", createdAt: new Date(), updatedAt: new Date() },
];

export async function GET(req: Request) {
  const auth = await requireSession();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    const url = new URL(req.url);
    const mine = url.searchParams.get("mine") === "1";
    const where = auth.user.role === "admin" && !mine ? {} : { userId: auth.user.id };
    const items = await db.leaveRequest.findMany({ where, orderBy: { createdAt: "asc" } });
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: demoLeaveRequests });
  }
}

export async function POST(req: Request) {
  const auth = await requireSession();
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  let body: { type?: string; fromDate?: string; toDate?: string; notes?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  if (!body.type || !body.fromDate || !body.toDate || !body.notes?.trim()) {
    return NextResponse.json({ error: "Type, from date, to date and a reason are all required" }, { status: 400 });
  }

  try {
    const days = daysBetween(body.fromDate, body.toDate);
    const reqNo = `LV-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const created = await db.leaveRequest.create({
      data: {
        reqNo,
        userId: auth.user.id,
        userName: auth.user.name,
        type: body.type,
        fromDate: body.fromDate,
        toDate: body.toDate,
        days,
        status: "Pending",
        notes: body.notes.trim(),
      },
    });
    return NextResponse.json({ leaveRequest: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
}
