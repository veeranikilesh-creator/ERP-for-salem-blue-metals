"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { toast } from "sonner";
import {
  Search,
  Plus,
  Mail,
  MapPin,
  MoreHorizontal,
  Filter,
  Grid3X3,
  List,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { EmployeeDetailDrawer } from "./employee-detail-drawer";

const statusColorMap: Record<string, string> = {
  Active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "On Leave": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Remote: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Inactive: "bg-muted text-muted-foreground",
};

const avatarColors = [
  "bg-[#2563EB]",
  "bg-emerald-600",
  "bg-amber-600",
  "bg-purple-600",
  "bg-rose-600",
  "bg-teal-600",
  "bg-indigo-600",
  "bg-orange-600",
  "bg-cyan-600",
  "bg-pink-600",
  "bg-lime-600",
  "bg-violet-600",
];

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

type FormState = {
  name: string;
  role: string;
  department: string;
  email: string;
  status: string;
  joinDate: string;
};

const blankForm: FormState = {
  name: "",
  role: "",
  department: "Engineering",
  email: "",
  status: "Active",
  joinDate: new Date().toISOString().slice(0, 10),
};

export function EmployeeDirectory() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deptFilter, setDeptFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [viewing, setViewing] = useState<Employee | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [form, setForm] = useState<FormState>(blankForm);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/employees", { cache: "no-store" });
      const data = await res.json();
      setEmployees(data.items ?? []);
    } catch {
      toast.error("Failed to load employees");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const departments = useMemo(
    () => Array.from(new Set(employees.map((e) => e.department))),
    [employees],
  );

  const filteredEmployees = useMemo(() => {
    let result = [...employees];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (emp) =>
          emp.name.toLowerCase().includes(q) ||
          emp.role.toLowerCase().includes(q) ||
          emp.department.toLowerCase().includes(q) ||
          emp.email.toLowerCase().includes(q),
      );
    }
    if (deptFilter !== "all") {
      result = result.filter((emp) => emp.department === deptFilter);
    }
    return result;
  }, [employees, searchQuery, deptFilter]);

  const openNew = () => {
    setEditing(null);
    setForm(blankForm);
    setDialogOpen(true);
  };

  const openEdit = (emp: Employee) => {
    setEditing(emp);
    setForm({
      name: emp.name,
      role: emp.role,
      department: emp.department,
      email: emp.email,
      status: emp.status,
      joinDate: emp.joinDate,
    });
    setDialogOpen(true);
  };

  const submit = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.role.trim() || !form.department.trim()) {
      toast.error("All fields are required");
      return;
    }
    setBusy(true);
    try {
      const res = editing
        ? await fetch(`/api/employees/${editing.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          })
        : await fetch("/api/employees", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
          });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Save failed");
      }
      toast.success(editing ? "Employee updated" : "Employee added");
      setDialogOpen(false);
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const deactivate = async (emp: Employee) => {
    if (!confirm(`Deactivate ${emp.name}?`)) return;
    try {
      const res = await fetch(`/api/employees/${emp.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Inactive" }),
      });
      if (!res.ok) throw new Error();
      toast.success(`${emp.name} deactivated`);
      await load();
    } catch {
      toast.error("Failed to deactivate");
    }
  };

  const activeCount = employees.filter((e) => e.status === "Active").length;
  const onLeaveCount = employees.filter((e) =>
    e.status.toLowerCase().includes("leave"),
  ).length;
  const newThisMonth = employees.filter((e) => {
    try {
      const d = new Date(e.joinDate);
      const now = new Date();
      return (
        d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
      );
    } catch {
      return false;
    }
  }).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total Employees", value: employees.length, accent: "text-brand" },
          { label: "Active", value: activeCount, accent: "text-emerald-500" },
          { label: "On Leave", value: onLeaveCount, accent: "text-amber-500" },
          { label: "New (This Month)", value: newThisMonth, accent: "text-violet-500" },
        ].map((s) => (
          <Card key={s.label} className="glass-card !bg-transparent rounded-xl">
            <CardContent className="p-4">
              <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                {s.label}
              </p>
              <p className={`text-2xl font-bold tracking-tight tabular-nums mt-1 ${s.accent}`}>
                {loading ? "…" : s.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Employee Directory</h2>
          <p className="text-sm text-muted-foreground">
            {loading ? "Loading…" : `${filteredEmployees.length} employees across ${departments.length} departments`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search employees..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 pl-8 w-56 text-sm"
            />
          </div>
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="h-9 w-40 text-sm">
              <Filter className="h-3.5 w-3.5 mr-1" />
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex border rounded-md">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="icon"
              className={`h-9 w-9 rounded-r-none ${viewMode === "grid" ? "bg-[#2563EB] hover:bg-[#1d4ed8]" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              className={`h-9 w-9 rounded-l-none ${viewMode === "list" ? "bg-[#2563EB] hover:bg-[#1d4ed8]" : ""}`}
              onClick={() => setViewMode("list")}
            >
              <List className="h-3.5 w-3.5" />
            </Button>
          </div>
          <Button size="sm" className="h-9 gap-1.5 text-sm bg-[#f97316] hover:bg-[#ea580c] text-white" onClick={openNew}>
            <Plus className="h-3.5 w-3.5" />
            Add Employee
          </Button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredEmployees.map((emp, index) => (
            <Card key={emp.id} className="shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <Avatar className="h-11 w-11 shrink-0">
                    <AvatarFallback className={`${avatarColors[index % avatarColors.length]} text-white text-xs font-semibold`}>
                      {emp.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1" onClick={() => { setViewing(emp); setViewOpen(true); }}>
                    <h3 className="text-sm font-semibold truncate group-hover:text-[#2563EB] transition-colors">{emp.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">{emp.role}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => { setViewing(emp); setViewOpen(true); }}>View Profile</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => openEdit(emp)}>Edit Details</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600" onClick={() => deactivate(emp)}>Deactivate</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail className="h-3 w-3 shrink-0" />
                    <span className="truncate">{emp.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span>{emp.department}</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusColorMap[emp.status] ?? ""}`}>
                    {emp.status}
                  </span>
                  <span className="text-[10px] text-muted-foreground">Joined {emp.joinDate}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="shadow-sm">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs font-semibold">Employee</TableHead>
                  <TableHead className="text-xs font-semibold">Role</TableHead>
                  <TableHead className="text-xs font-semibold">Department</TableHead>
                  <TableHead className="text-xs font-semibold">Email</TableHead>
                  <TableHead className="text-xs font-semibold">Status</TableHead>
                  <TableHead className="text-xs font-semibold">Join Date</TableHead>
                  <TableHead className="text-xs font-semibold w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmployees.map((emp, index) => (
                  <TableRow key={emp.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <TableCell onClick={() => { setViewing(emp); setViewOpen(true); }}>
                      <div className="flex items-center gap-2.5">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className={`${avatarColors[index % avatarColors.length]} text-white text-[10px] font-semibold`}>
                            {emp.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{emp.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{emp.role}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{emp.department}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{emp.email}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${statusColorMap[emp.status] ?? ""}`}>
                        {emp.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{emp.joinDate}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => { setViewing(emp); setViewOpen(true); }}>View Profile</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openEdit(emp)}>Edit Details</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600" onClick={() => deactivate(emp)}>Deactivate</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? `Edit ${editing.name}` : "Add Employee"}</DialogTitle>
            <DialogDescription>
              {editing ? "Update employee details." : "Add a new employee to the directory."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="role">Role</Label>
                <Input id="role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="Software Engineer" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="department">Department</Label>
                <Input id="department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="status">Status</Label>
                <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                  <SelectTrigger id="status"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="joinDate">Join Date</Label>
                <Input id="joinDate" type="date" value={form.joinDate} onChange={(e) => setForm({ ...form, joinDate: e.target.value })} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={busy}>Cancel</Button>
            <Button onClick={submit} disabled={busy} className="bg-[#2563EB] hover:bg-[#1d4ed8]">
              {busy ? "Saving…" : editing ? "Save changes" : "Add employee"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Drawer — Zoho-style detail panel */}
      <EmployeeDetailDrawer
        employee={viewing}
        open={viewOpen}
        onOpenChange={setViewOpen}
        onSaved={() => load()}
        onDeleted={() => {
          setViewOpen(false);
          load();
        }}
      />
    </div>
  );
}
