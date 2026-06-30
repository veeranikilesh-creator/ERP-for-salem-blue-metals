"use client";

import { CreditCard, Clock, AlertTriangle, CheckCircle, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const creditInvoices = [
  { id: "INV-002", customer: "Sharma Enterprises", amount: 28500, invoiceDate: "2025-06-28", dueDate: "Today", overdue: false, daysPending: 0 },
  { id: "INV-004", customer: "Gupta Industries", amount: 42000, invoiceDate: "2025-06-15", dueDate: "2025-06-28", overdue: true, daysPending: 2 },
  { id: "INV-006", customer: "Singh Traders", amount: 18900, invoiceDate: "2025-06-20", dueDate: "Today", overdue: false, daysPending: 0 },
  { id: "INV-008", customer: "Verma Corp", amount: 35200, invoiceDate: "2025-06-10", dueDate: "2025-06-27", overdue: true, daysPending: 3 },
  { id: "INV-010", customer: "Kumar Industries", amount: 22800, invoiceDate: "2025-06-22", dueDate: "Today", overdue: false, daysPending: 0 },
  { id: "INV-012", customer: "Reddy Traders", amount: 15600, invoiceDate: "2025-06-18", dueDate: "2025-06-25", overdue: true, daysPending: 5 },
];

const todayDue = creditInvoices.filter((c) => !c.overdue);
const overdue = creditInvoices.filter((c) => c.overdue);
const totalDue = creditInvoices.reduce((s, c) => s + c.amount, 0);
const totalOverdue = overdue.reduce((s, c) => s + c.amount, 0);
const totalToday = todayDue.reduce((s, c) => s + c.amount, 0);

const recentCollections = [
  { id: "COL-001", customer: "Mehta & Sons", amount: 18500, collectedOn: "Today", method: "Bank Transfer" },
  { id: "COL-002", customer: "Patel Traders", amount: 12300, collectedOn: "Yesterday", method: "Cash" },
  { id: "COL-003", customer: "Joshi Brothers", amount: 8900, collectedOn: "Yesterday", method: "Cheque" },
];

export function CreditCollectionScreen() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Credit Sale Collections</h1>
          <p className="text-xs text-muted-foreground">One-day credit sale collection tracking and pending invoices.</p>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
          <Filter className="h-3.5 w-3.5" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <CreditCard className="h-4 w-4 text-amber-600" />
              </div>
            </div>
            <div className="text-2xl font-bold">₹{totalDue.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Total Outstanding</div>
            <div className="text-xs text-muted-foreground mt-1">{creditInvoices.length} invoices pending</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Clock className="h-4 w-4 text-blue-600" />
              </div>
            </div>
            <div className="text-2xl font-bold">₹{totalToday.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Due Today</div>
            <div className="text-xs text-muted-foreground mt-1">{todayDue.length} invoices</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertTriangle className="h-4 w-4 text-red-600" />
              </div>
              <Badge variant="destructive" className="text-[10px]">{overdue.length} overdue</Badge>
            </div>
            <div className="text-2xl font-bold">₹{totalOverdue.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Overdue Amount</div>
            <div className="text-xs text-muted-foreground mt-1">Requires follow-up</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
              </div>
            </div>
            <div className="text-2xl font-bold">{recentCollections.length}</div>
            <div className="text-sm font-medium mt-1">Collected Today</div>
            <div className="text-xs text-muted-foreground mt-1">₹{(recentCollections.reduce((s, c) => s + c.amount, 0)).toLocaleString("en-IN")} received</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Due Today */}
        <Card className="rounded-lg border border-border bg-background">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-500" />
              Due Today
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {todayDue.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between py-2.5 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <CreditCard className="h-3.5 w-3.5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{inv.customer}</div>
                      <div className="text-[11px] text-muted-foreground">{inv.id} · Invoice: {inv.invoiceDate}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">₹{inv.amount.toLocaleString("en-IN")}</div>
                    <Badge variant="secondary" className="text-[9px] px-1 py-0">Due Today</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Overdue */}
        <Card className="rounded-lg border border-red-200 dark:border-red-800 bg-red-50/30 dark:bg-red-900/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              Overdue
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {overdue.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between py-2.5 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                      <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{inv.customer}</div>
                      <div className="text-[11px] text-muted-foreground">{inv.id} · Due: {inv.dueDate}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-red-600">₹{inv.amount.toLocaleString("en-IN")}</div>
                    <Badge variant="destructive" className="text-[9px] px-1 py-0">{inv.daysPending}d overdue</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Collections */}
      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-500" />
            Recent Collections
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {recentCollections.map((col) => (
              <div key={col.id} className="flex items-center justify-between py-2.5 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{col.customer}</div>
                    <div className="text-[11px] text-muted-foreground">{col.id} · {col.collectedOn} · {col.method}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-emerald-600">+₹{col.amount.toLocaleString("en-IN")}</div>
                  <Badge variant="default" className="text-[9px] px-1 py-0">Collected</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
