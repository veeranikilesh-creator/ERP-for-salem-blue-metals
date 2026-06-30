"use client";
import { ShieldCheck } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { UserRow } from "@/lib/demo-data";

const status: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-600",
  Invited: "bg-blue-500/10 text-blue-500",
  Suspended: "bg-red-500/10 text-red-500",
};
const role: Record<string, string> = {
  Admin: "bg-brand/10 text-brand",
  Manager: "bg-indigo-500/10 text-indigo-500",
  User: "bg-muted text-muted-foreground",
};

const columns: Column<UserRow>[] = [
  { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "email", label: "Email", render: (r) => <span className="text-muted-foreground">{r.email}</span> },
  { key: "role", label: "Role", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${role[r.role] ?? "bg-muted"}`}>{r.role}</span> },
  { key: "lastLogin", label: "Last login" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${status[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "name", label: "Name", required: true },
  { key: "email", label: "Email", type: "email", required: true },
  { key: "role", label: "Role", type: "select", options: ["Admin", "Manager", "User"], default: "User" },
  { key: "status", label: "Status", type: "select", options: ["Invited", "Active", "Suspended"], default: "Invited" },
  { key: "lastLogin", label: "Last login", default: "—" },
];

export default function UsersPage() {
  return (
    <ModulePage<UserRow>
      module="Users" moduleKey="users" idPrefix="U" icon={ShieldCheck}
      description="Workspace access and roles"
      columns={columns} kanbanField="role" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: r.email, fields: [
        { label: "Role", value: r.role }, { label: "Last login", value: r.lastLogin }, { label: "Status", value: r.status }] })}
    />
  );
}
