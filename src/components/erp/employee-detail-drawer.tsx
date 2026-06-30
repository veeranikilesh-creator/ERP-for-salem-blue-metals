"use client";

import { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  Building2,
  Calendar,
  IdCard,
  Briefcase,
  Save,
  Trash2,
  Loader2,
  CheckCircle2,
  Clock,
  Ban,
  MapPin,
  CheckSquare,
  ListChecks,
  AlertTriangle,
  CalendarCheck,
  XCircle,
  TimerReset,
} from "lucide-react";
import { toast } from "sonner";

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
  employee: Employee | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSaved: () => void;
  onDeleted: () => void;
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

/* ─── Deterministic per-employee work + attendance generators ───
   These use the employee ID as a seed so the data is stable across renders
   and consistent between sessions, while different per person.
*/

function seededRand(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

type TaskRow = {
  id: string;
  title: string;
  project: string;
  status: "Completed" | "In Progress" | "Pending" | "Overdue";
  priority: "High" | "Medium" | "Low";
  due: string;
  progress: number;
};

const taskTitles = [
  "Quarterly close review",
  "Refactor checkout flow",
  "Vendor scorecard refresh",
  "Onboarding policy update",
  "Renew compliance certs",
  "Process Q3 payroll",
  "Design product brief",
  "Optimize SQL on /reports",
  "Reconcile bank statements",
  "Customer outreach push",
  "Update employee handbook",
  "Sprint planning notes",
];
const projects = ["Atlas", "Mercury", "Nova", "Aurora", "Helios", "Orion"];

function genTasks(empId: string): TaskRow[] {
  const r = seededRand(empId);
  const count = 5 + Math.floor(r() * 4); // 5–8 tasks
  const out: TaskRow[] = [];
  const statuses: TaskRow["status"][] = ["Completed", "In Progress", "Pending", "Overdue"];
  const priorities: TaskRow["priority"][] = ["High", "Medium", "Low"];
  for (let i = 0; i < count; i++) {
    const status = statuses[Math.floor(r() * statuses.length)];
    const progress =
      status === "Completed" ? 100
      : status === "Overdue" ? Math.floor(r() * 60)
      : status === "In Progress" ? 30 + Math.floor(r() * 60)
      : Math.floor(r() * 30);
    const dueOffsetDays = Math.floor(r() * 30) - 10; // -10..+20 days from today
    const due = new Date(Date.now() + dueOffsetDays * 86400000).toISOString().slice(0, 10);
    out.push({
      id: `T-${empId.slice(-4)}-${i}`,
      title: taskTitles[Math.floor(r() * taskTitles.length)],
      project: projects[Math.floor(r() * projects.length)],
      status,
      priority: priorities[Math.floor(r() * priorities.length)],
      due,
      progress,
    });
  }
  return out;
}

type AttendanceDay = {
  date: string;
  state: "Present" | "Absent" | "Late" | "Leave" | "WFH";
  hours: number;
};

function genAttendance(empId: string): { rows: AttendanceDay[]; monthPct: number } {
  const r = seededRand(empId + "att");
  const rows: AttendanceDay[] = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const day = d.getDay();
    if (day === 0 || day === 6) continue; // skip weekends
    const roll = r();
    const state: AttendanceDay["state"] =
      roll < 0.78 ? "Present"
      : roll < 0.86 ? "WFH"
      : roll < 0.92 ? "Late"
      : roll < 0.97 ? "Leave"
      : "Absent";
    const hours =
      state === "Present" || state === "WFH" ? 8 + Math.round(r() * 10) / 10
      : state === "Late" ? 6 + Math.round(r() * 15) / 10
      : 0;
    rows.push({ date: d.toISOString().slice(0, 10), state, hours });
  }
  const present = rows.filter((row) => row.state === "Present" || row.state === "WFH").length;
  const monthPct = Math.round((present / rows.length) * 100);
  return { rows: rows.reverse(), monthPct };
}

const statusMeta = (s: string) => {
  const v = s.toLowerCase();
  if (v === "active")
    return { Icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-900/30" };
  if (v.includes("leave"))
    return { Icon: Clock, color: "text-amber-500", bg: "bg-amber-100 dark:bg-amber-900/30" };
  return { Icon: Ban, color: "text-muted-foreground", bg: "bg-muted" };
};

export function EmployeeDetailDrawer({ employee, open, onOpenChange, onSaved, onDeleted }: Props) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Active");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setRole(employee.role);
      setDepartment(employee.department);
      setEmail(employee.email);
      setStatus(employee.status);
      // these aren't on the model yet — kept as local-only fields
      setPhone(localStorage.getItem(`emp-${employee.id}-phone`) ?? "");
      setLocation(localStorage.getItem(`emp-${employee.id}-loc`) ?? "");
      setNotes(localStorage.getItem(`emp-${employee.id}-notes`) ?? "");
      setTab("overview");
    }
  }, [employee]);

  if (!employee) return null;

  const [from, to] = gradFor(employee.name);
  const { Icon: StatusIcon, color: statusColor, bg: statusBg } = statusMeta(status);

  const tenure = (() => {
    try {
      const d = new Date(employee.joinDate);
      const months = Math.floor((Date.now() - d.getTime()) / (1000 * 60 * 60 * 24 * 30));
      if (months < 12) return `${months} months`;
      return `${Math.floor(months / 12)}y ${months % 12}m`;
    } catch {
      return "—";
    }
  })();

  const handleSave = async () => {
    setBusy(true);
    try {
      const res = await fetch(`/api/employees/${employee.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, department, email, status }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Save failed");
        return;
      }
      // Persist UI-only fields locally
      localStorage.setItem(`emp-${employee.id}-phone`, phone);
      localStorage.setItem(`emp-${employee.id}-loc`, location);
      localStorage.setItem(`emp-${employee.id}-notes`, notes);
      toast.success("Employee updated");
      onSaved();
    } catch {
      toast.error("Network error");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Remove ${employee.name}?`)) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/employees/${employee.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error ?? "Delete failed");
        return;
      }
      toast.success("Removed");
      onDeleted();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-xl overflow-y-auto p-0">
        <div className="relative px-6 pt-6 pb-4 border-b">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-32"
            style={{ background: `linear-gradient(180deg, ${from}22, transparent)` }}
          />
          <SheetHeader className="relative">
            <SheetTitle className="sr-only">{employee.name}</SheetTitle>
            <SheetDescription className="sr-only">
              Employee profile and management
            </SheetDescription>
            <div className="flex items-start gap-4">
              <div
                className="h-16 w-16 rounded-full flex items-center justify-center text-xl font-bold text-white shrink-0"
                style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
              >
                {employee.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-lg font-bold leading-tight truncate">{employee.name}</p>
                <p className="text-sm text-muted-foreground truncate">{role}</p>
                <p className="text-xs text-muted-foreground/70 truncate">
                  {department} · {employee.id}
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  <Badge className={`text-[10px] ${statusBg} ${statusColor} gap-1 border-0`}>
                    <StatusIcon className="h-3 w-3" />
                    {status}
                  </Badge>
                </div>
              </div>
            </div>

          </SheetHeader>
        </div>

        <div className="px-6 pb-6">
          <Tabs value={tab} onValueChange={setTab} className="mt-4">
            <TabsList className="grid grid-cols-7 w-full">
              <TabsTrigger value="overview" className="text-[11px]">Overview</TabsTrigger>
              <TabsTrigger value="work" className="text-[11px]">Work</TabsTrigger>
              <TabsTrigger value="attendance" className="text-[11px]">Attend.</TabsTrigger>
              <TabsTrigger value="leaves" className="text-[11px]">Leaves</TabsTrigger>
              <TabsTrigger value="personal" className="text-[11px]">Personal</TabsTrigger>
              <TabsTrigger value="job" className="text-[11px]">Job</TabsTrigger>
              <TabsTrigger value="notes" className="text-[11px]">Notes</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-4 space-y-3">
              <InfoRow icon={Mail} label="Email" value={employee.email} />
              <InfoRow icon={Briefcase} label="Role" value={employee.role} />
              <InfoRow icon={Building2} label="Department" value={employee.department} />
              <InfoRow icon={Calendar} label="Join Date" value={employee.joinDate} />
              <InfoRow icon={Clock} label="Tenure" value={tenure} />
              <InfoRow icon={IdCard} label="Employee ID" value={employee.id} />
            </TabsContent>

            <TabsContent value="work" className="mt-4 space-y-3">
              <WorkPanel employeeId={employee.id} />
            </TabsContent>

            <TabsContent value="attendance" className="mt-4 space-y-3">
              <AttendancePanel employeeId={employee.id} />
            </TabsContent>

            <TabsContent value="leaves" className="mt-4 space-y-3">
              <LeavesPanel employeeName={employee.name} />
            </TabsContent>

            <TabsContent value="personal" className="mt-4 space-y-3">
              <Field label="Email" icon={Mail}>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
              <Field label="Phone" icon={Phone}>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 9876543210"
                />
              </Field>
              <Field label="Location" icon={MapPin}>
                <Input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Bengaluru, India"
                />
              </Field>
            </TabsContent>

            <TabsContent value="job" className="mt-4 space-y-3">
              <Field label="Full Name" icon={IdCard}>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </Field>
              <Field label="Role / Title" icon={Briefcase}>
                <Input value={role} onChange={(e) => setRole(e.target.value)} />
              </Field>
              <Field label="Department" icon={Building2}>
                <Input
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
              </Field>
              <Field label="Status">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-md bg-background border border-input px-3 py-2 text-sm"
                >
                  <option>Active</option>
                  <option>On Leave</option>
                  <option>Inactive</option>
                </select>
              </Field>
            </TabsContent>

            <TabsContent value="notes" className="mt-4">
              <Label className="text-xs">Internal notes (visible to HR only)</Label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={8}
                className="mt-1.5 w-full rounded-md bg-background border border-input px-3 py-2 text-sm font-mono"
                placeholder="Performance, training, recognition…"
              />
              <p className="text-[11px] text-muted-foreground mt-1.5">
                Notes are saved on this device.
              </p>
            </TabsContent>
          </Tabs>

          <div className="flex items-center justify-between gap-2 mt-6 pt-4 border-t">
            <Button
              variant="ghost"
              onClick={handleDelete}
              disabled={busy}
              className="text-red-500 hover:text-red-600 gap-1.5"
            >
              <Trash2 className="h-4 w-4" /> Remove
            </Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)} disabled={busy}>
                Close
              </Button>
              <Button
                onClick={handleSave}
                disabled={busy}
                className="bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 py-2 border-b border-border/60 last:border-b-0">
      <div className="h-8 w-8 rounded-md bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-brand" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="text-sm font-medium truncate">{value}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon?: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label className="text-xs flex items-center gap-1.5">
        {Icon ? <Icon className="h-3 w-3 text-brand" /> : null}
        {label}
      </Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

const taskStatusStyle: Record<TaskRow["status"], string> = {
  Completed:    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "In Progress":"bg-[color:var(--brand)]/15 text-brand",
  Pending:      "bg-muted text-muted-foreground",
  Overdue:      "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const priorityStyle: Record<TaskRow["priority"], string> = {
  High:   "text-red-500",
  Medium: "text-amber-500",
  Low:    "text-emerald-500",
};

function WorkPanel({ employeeId }: { employeeId: string }) {
  const tasks = genTasks(employeeId);
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;
  const overdue = tasks.filter((t) => t.status === "Overdue").length;
  const completionPct = total ? Math.round((completed / total) * 100) : 0;

  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        <Stat icon={ListChecks} label="Total" value={total} color="text-brand" />
        <Stat icon={CheckSquare} label="Done" value={completed} color="text-emerald-500" />
        <Stat icon={Briefcase} label="Active" value={inProgress} color="text-[color:var(--accent2)]" />
        <Stat icon={AlertTriangle} label="Overdue" value={overdue} color="text-red-500" />
      </div>

      <div className="rounded-md border border-border p-3">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-muted-foreground">Quarter completion</span>
          <span className="font-semibold tabular-nums">{completionPct}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-brand rounded-full" style={{ width: `${completionPct}%` }} />
        </div>
      </div>

      <div className="rounded-md border border-border divide-y divide-border">
        {tasks.map((t) => (
          <div key={t.id} className="px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium truncate flex-1">{t.title}</p>
              <Badge className={`text-[10px] ${taskStatusStyle[t.status]} border-0 shrink-0`}>
                {t.status}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-[11px] text-muted-foreground mt-1">
              <span className="truncate">
                {t.project} ·{" "}
                <span className={`font-semibold ${priorityStyle[t.priority]}`}>{t.priority}</span>
              </span>
              <span>Due {t.due}</span>
            </div>
            <div className="mt-1.5 h-1 rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  t.status === "Overdue" ? "bg-red-500" :
                  t.status === "Completed" ? "bg-emerald-500" : "bg-brand"
                }`}
                style={{ width: `${t.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const attendanceStyle: Record<AttendanceDay["state"], { icon: React.ElementType; cls: string }> = {
  Present: { icon: CheckCircle2,   cls: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" },
  WFH:     { icon: Building2,      cls: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-400" },
  Late:    { icon: TimerReset,     cls: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  Leave:   { icon: CalendarCheck,  cls: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400" },
  Absent:  { icon: XCircle,        cls: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" },
};

function AttendancePanel({ employeeId }: { employeeId: string }) {
  const { rows, monthPct } = genAttendance(employeeId);
  const present = rows.filter((r) => r.state === "Present" || r.state === "WFH").length;
  const leaves  = rows.filter((r) => r.state === "Leave").length;
  const late    = rows.filter((r) => r.state === "Late").length;
  const absent  = rows.filter((r) => r.state === "Absent").length;
  const totalHours = rows.reduce((s, r) => s + r.hours, 0);

  return (
    <>
      <div className="grid grid-cols-4 gap-2">
        <Stat icon={CheckCircle2} label="Present" value={present} color="text-emerald-500" />
        <Stat icon={TimerReset} label="Late" value={late} color="text-amber-500" />
        <Stat icon={CalendarCheck} label="Leave" value={leaves} color="text-violet-500" />
        <Stat icon={XCircle} label="Absent" value={absent} color="text-red-500" />
      </div>

      <div className="rounded-md border border-border p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Attendance % (last 2 weeks)</span>
          <span className="font-semibold tabular-nums">{monthPct}%</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${monthPct}%` }} />
        </div>
        <p className="text-[11px] text-muted-foreground mt-2">
          Total hours logged: <span className="font-semibold text-foreground">{totalHours.toFixed(1)}h</span>
        </p>
      </div>

      <div className="rounded-md border border-border divide-y divide-border">
        {rows.map((r) => {
          const meta = attendanceStyle[r.state];
          const Icon = meta.icon;
          return (
            <div key={r.date} className="px-3 py-2 flex items-center gap-3 text-sm">
              <div className={`h-7 w-7 rounded-md flex items-center justify-center shrink-0 ${meta.cls}`}>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-mono text-muted-foreground">{r.date}</p>
                <p className="text-sm font-medium">{r.state}</p>
              </div>
              <span className="text-xs tabular-nums text-muted-foreground">
                {r.hours > 0 ? `${r.hours.toFixed(1)}h` : "—"}
              </span>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <div className="rounded-md border border-border p-2.5 text-center">
      <Icon className={`h-4 w-4 mx-auto mb-1 ${color}`} />
      <p className={`text-lg font-bold tabular-nums leading-none ${color}`}>{value}</p>
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

type LeavePanelRow = {
  id: string;
  reqNo: string;
  userName: string;
  type: string;
  fromDate: string;
  toDate: string;
  days: number;
  status: string;
  notes: string | null;
};

function LeavesPanel({ employeeName }: { employeeName: string }) {
  const [items, setItems] = useState<LeavePanelRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/leave-requests", { cache: "no-store" });
        const data = await res.json();
        if (!alive) return;
        const filtered: LeavePanelRow[] = (data.items ?? []).filter((r: LeavePanelRow) =>
          r.userName?.toLowerCase().includes(employeeName.toLowerCase()),
        );
        setItems(filtered);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [employeeName]);

  if (loading) return <p className="text-sm text-muted-foreground">Loading leave history…</p>;

  if (items.length === 0) {
    return (
      <div className="text-center py-10 border border-dashed border-border rounded-md">
        <CalendarCheck className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
        <p className="text-sm font-medium">No leave requests on record</p>
        <p className="text-[11px] text-muted-foreground mt-1">
          Employees submit leave from their own portal.
        </p>
      </div>
    );
  }

  const isCurrentlyOnLeave = items.some((r) => {
    if (r.status !== "Pending" && r.status !== "Approved") return false;
    const today = new Date().toISOString().slice(0, 10);
    return r.fromDate <= today && today <= r.toDate;
  });

  return (
    <>
      <div
        className={`rounded-md border px-3 py-2 text-sm font-medium flex items-center gap-2 ${
          isCurrentlyOnLeave
            ? "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-700"
            : "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-700"
        }`}
      >
        {isCurrentlyOnLeave ? (
          <>
            <Clock className="h-4 w-4" />
            On leave right now
          </>
        ) : (
          <>
            <CheckCircle2 className="h-4 w-4" />
            Currently at work
          </>
        )}
      </div>

      <div className="rounded-md border border-border divide-y divide-border">
        {items.map((r) => {
          const v = r.status.toLowerCase();
          const cls =
            v === "approved" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
            : v === "rejected" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
            : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
          return (
            <div key={r.id} className="px-3 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge className="text-[10px] bg-brand-soft text-brand border-0">{r.type}</Badge>
                  <span className="text-xs font-mono text-muted-foreground">{r.reqNo}</span>
                </div>
                <Badge className={`text-[10px] ${cls} border-0`}>{r.status}</Badge>
              </div>
              <p className="text-sm mt-1">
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
    </>
  );
}
