"use client";

import { useCallback, useEffect, useState } from "react";
import { CalendarDays, Plus, Loader2, CalendarCheck, Clock, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

type LeaveRequest = {
  id: string;
  reqNo: string;
  userId: string;
  userName: string;
  type: string;
  fromDate: string;
  toDate: string;
  days: number;
  status: string;
  notes: string | null;
  createdAt: string;
};

const todayStr = () => new Date().toISOString().slice(0, 10);

const statusStyle = (s: string) => {
  const v = s.toLowerCase();
  if (v === "approved")
    return { cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400", icon: CalendarCheck };
  if (v === "rejected")
    return { cls: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400", icon: XCircle };
  return { cls: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400", icon: Clock };
};

export function MyLeavesScreen() {
  const [items, setItems] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const [type, setType] = useState("Casual");
  const [fromDate, setFromDate] = useState(todayStr());
  const [toDate, setToDate] = useState(todayStr());
  const [notes, setNotes] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leave-requests?mine=1", { cache: "no-store" });
      const data = await res.json();
      setItems(data.items ?? []);
    } catch {
      toast.error("Failed to load leave requests");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim()) {
      toast.error("Please provide a reason for your leave");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/leave-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, fromDate, toDate, notes }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Submission failed");
        return;
      }
      toast.success("Leave request submitted");
      setOpen(false);
      setNotes("");
      setType("Casual");
      setFromDate(todayStr());
      setToDate(todayStr());
      await load();
    } catch {
      toast.error("Network error");
    } finally {
      setBusy(false);
    }
  };

  const stats = {
    pending: items.filter((i) => i.status === "Pending").length,
    approved: items.filter((i) => i.status === "Approved").length,
    rejected: items.filter((i) => i.status === "Rejected").length,
    daysUsed: items
      .filter((i) => i.status === "Approved")
      .reduce((s, i) => s + i.days, 0),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center">
          <CalendarDays className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My Leaves</h1>
          <p className="text-sm text-muted-foreground">
            Request time off and track your balance.
          </p>
        </div>
        <Button
          onClick={() => setOpen(true)}
          className="ml-auto bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
        >
          <Plus className="h-4 w-4" /> Request Leave
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Stat label="Pending" value={stats.pending} color="text-amber-500" />
        <Stat label="Approved" value={stats.approved} color="text-emerald-500" />
        <Stat label="Rejected" value={stats.rejected} color="text-red-500" />
        <Stat label="Days Used (YTD)" value={stats.daysUsed} color="text-brand" />
      </div>

      <Card className="glass-card !bg-transparent rounded-xl">
        <CardContent className="p-5">
          <h3 className="text-base font-semibold mb-3">Your leave history</h3>
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : items.length === 0 ? (
            <div className="text-center py-12">
              <CalendarDays className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm font-medium">No leave requests yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Click <span className="text-brand font-semibold">+ Request Leave</span> to submit one.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {items.map((r) => {
                const { cls, icon: Icon } = statusStyle(r.status);
                return (
                  <div key={r.id} className="py-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Badge className="text-[10px] bg-brand-soft text-brand border-0">
                          {r.type}
                        </Badge>
                        <p className="text-sm font-mono text-muted-foreground">{r.reqNo}</p>
                      </div>
                      <Badge className={`text-[10px] ${cls} border-0 gap-1`}>
                        <Icon className="h-3 w-3" />
                        {r.status}
                      </Badge>
                    </div>
                    <p className="text-sm mt-1.5">
                      {r.fromDate} → {r.toDate}{" "}
                      <span className="text-xs text-muted-foreground">({r.days} day{r.days > 1 ? "s" : ""})</span>
                    </p>
                    {r.notes && (
                      <p className="text-xs text-muted-foreground mt-1 italic">&ldquo;{r.notes}&rdquo;</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Leave</DialogTitle>
            <DialogDescription>
              Submit a leave request for manager approval. A reason is required.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <Label className="text-xs">Type</Label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full mt-1 rounded-md bg-background border border-input px-3 py-2 text-sm"
              >
                <option>Casual</option>
                <option>Sick</option>
                <option>Vacation</option>
                <option>Personal</option>
                <option>Bereavement</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">From</Label>
                <Input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label className="text-xs">To</Label>
                <Input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <Label className="text-xs">Reason</Label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                required
                placeholder="Briefly explain why you need this leave (min 5 chars)…"
                className="w-full mt-1 rounded-md bg-background border border-input px-3 py-2 text-sm"
              />
              <p className="text-[11px] text-muted-foreground mt-1">
                Your manager and HR will see this reason.
              </p>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
                Cancel
              </Button>
              <Button type="submit" disabled={busy} className="bg-[#f97316] hover:bg-[#ea580c] text-white">
                {busy ? <Loader2 className="h-4 w-4 animate-spin mr-1" /> : null}
                Submit Request
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <Card className="glass-card !bg-transparent rounded-xl">
      <CardContent className="p-4">
        <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className={`text-2xl font-bold tracking-tight tabular-nums mt-1 ${color}`}>{value}</p>
      </CardContent>
    </Card>
  );
}
