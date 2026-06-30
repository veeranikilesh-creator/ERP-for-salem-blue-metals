"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  UserPlus,
  Users,
  Activity,
  CalendarCheck,
  Pencil,
  Trash2,
  Loader2,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { EmployeeDetailDrawer } from "./employee-detail-drawer";

type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  status: string;
  joinDate: string;
  avatar: string;
};

type Props = {
  title: string;
  icon: LucideIcon;
  description: string;
  /** lowercase substrings to match employee.department */
  departmentMatches: string[];
  /** canonical department name used when creating new employees here */
  canonicalDepartment: string;
};

const palette = [
  ["#f97316", "#ea580c"],
  ["#06b6d4", "#0891b2"],
  ["#a855f7", "#7c3aed"],
  ["#10b981", "#059669"],
  ["#f43f5e", "#e11d48"],
  ["#3b82f6", "#1d4ed8"],
  ["#f59e0b", "#d97706"],
  ["#8b5cf6", "#6d28d9"],
];
const gradFor = (name: string) => {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
};

const statusBadge = (s: string) => {
  const v = s.toLowerCase();
  if (v === "active") return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
  if (v.includes("leave")) return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
  return "bg-muted text-muted-foreground";
};

type FormState = {
  name: string;
  role: string;
  department: string;
  email: string;
  status: string;
};

const emptyForm = (dept: string): FormState => ({
  name: "",
  role: "",
  department: dept,
  email: "",
  status: "Active",
});

export function DepartmentScreen({
  title,
  icon: Icon,
  description,
  departmentMatches,
  canonicalDepartment,
}: Props) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm(canonicalDepartment));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerEmp, setDrawerEmp] = useState<Employee | null>(null);

  const openDrawer = (emp: Employee) => {
    setDrawerEmp(emp);
    setDrawerOpen(true);
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/employees", { cache: "no-store" });
      const data = await res.json();
      setEmployees(data.items ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const team = useMemo(
    () =>
      employees.filter((e) =>
        departmentMatches.some((d) => e.department.toLowerCase().includes(d)),
      ),
    [employees, departmentMatches],
  );

  const activeCount = team.filter((t) => t.status === "Active").length;
  const onLeave = team.filter((t) => t.status.toLowerCase().includes("leave")).length;

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm(canonicalDepartment));
    setOpen(true);
  };
  const openEdit = (emp: Employee) => {
    setEditing(emp);
    setForm({
      name: emp.name,
      role: emp.role,
      department: emp.department,
      email: emp.email,
      status: emp.status,
    });
    setOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.role) {
      toast.error("Name, role and email are required");
      return;
    }
    setBusy(true);
    try {
      const url = editing ? `/api/employees/${editing.id}` : "/api/employees";
      const method = editing ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? `${method} failed`);
        return;
      }
      toast.success(editing ? "Updated" : "Added");
      setOpen(false);
      await load();
    } catch {
      toast.error("Network error");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (emp: Employee) => {
    if (!confirm(`Remove ${emp.name}?`)) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/employees/${emp.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error ?? "Delete failed");
        return;
      }
      toast.success("Removed");
      await load();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center">
          <Icon className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Button
          onClick={openCreate}
          className="ml-auto bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
        >
          <UserPlus className="h-4 w-4" /> Add Member
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Team Size", value: team.length, icon: Users },
          { label: "Active", value: activeCount, icon: Activity },
          { label: "On Leave", value: onLeave, icon: CalendarCheck },
          { label: "Open Roles", value: Math.max(2, Math.round(team.length * 0.15)), icon: UserPlus },
        ].map((s) => {
          const I = s.icon;
          return (
            <Card key={s.label} className="glass-card !bg-transparent rounded-xl">
              <CardContent className="p-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center">
                  <I className="h-5 w-5 text-brand" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</p>
                  <p className="text-2xl font-bold tracking-tight tabular-nums">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="glass-card !bg-transparent rounded-xl animate-pulse">
              <CardContent className="p-5 h-44" />
            </Card>
          ))}
        </div>
      ) : team.length === 0 ? (
        <Card className="glass-card !bg-transparent rounded-xl">
          <CardContent className="p-12 text-center">
            <Users className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm font-semibold">No members in {title} yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Click <span className="text-brand font-semibold">+ Add Member</span> to create the first one.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {team.map((e) => {
            const [from, to] = gradFor(e.name);
            return (
              <Card
                key={e.id}
                onClick={() => openDrawer(e)}
                className="glass-card !bg-transparent rounded-xl group cursor-pointer hover:border-brand transition-colors"
              >
                <CardContent className="p-5 flex flex-col items-center text-center gap-2.5">
                  <div
                    className="h-14 w-14 rounded-full flex items-center justify-center text-lg font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
                  >
                    {e.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{e.name}</div>
                    <div className="text-xs text-muted-foreground">{e.role}</div>
                    <div className="text-[11px] text-muted-foreground/70 mt-0.5 truncate max-w-[180px]">
                      {e.email}
                    </div>
                  </div>
                  <Badge className={`text-[10px] ${statusBadge(e.status)}`}>{e.status}</Badge>
                  <div
                    className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(ev) => ev.stopPropagation()}
                  >
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2"
                      onClick={() => openEdit(e)}
                      disabled={busy}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-red-500 hover:text-red-600"
                      onClick={() => handleDelete(e)}
                      disabled={busy}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <EmployeeDetailDrawer
        employee={drawerEmp}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onSaved={() => {
          load();
        }}
        onDeleted={() => {
          setDrawerOpen(false);
          load();
        }}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? `Edit ${editing.name}` : `Add to ${title}`}</DialogTitle>
            <DialogDescription>
              {editing ? "Update employee details" : `New team member in ${canonicalDepartment}.`}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <Label className="text-xs">Name</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Priya Patel"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs">Role</Label>
                <Input
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="e.g. Manager"
                  required
                />
              </div>
              <div>
                <Label className="text-xs">Department</Label>
                <Input
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  required
                />
              </div>
            </div>
            <div>
              <Label className="text-xs">Email</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@company.com"
                required
              />
            </div>
            <div>
              <Label className="text-xs">Status</Label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full mt-1 rounded-md bg-background border border-input px-3 py-2 text-sm"
              >
                <option>Active</option>
                <option>On Leave</option>
                <option>Inactive</option>
              </select>
            </div>
            <DialogFooter className="pt-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={busy} className="bg-[#f97316] hover:bg-[#ea580c] text-white">
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-1" />
                ) : null}
                {editing ? "Save changes" : "Add member"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
