"use client";
import { BarChart3 } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { DashboardItem } from "@/lib/demo-data";

const columns: Column<DashboardItem>[] = [
  { key: "name", label: "Dashboard", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "owner", label: "Owner" },
  { key: "components", label: "Components" },
  { key: "lastViewed", label: "Last viewed" },
  { key: "shared", label: "Shared with" },
];

const createFields: CreateField[] = [
  { key: "name", label: "Dashboard name", required: true },
  { key: "owner", label: "Owner", default: "Me" },
  { key: "components", label: "Components", type: "number", default: "0" },
  { key: "shared", label: "Shared with", type: "select", options: ["Private", "All users", "Sales team", "Marketing team", "CS team", "Leadership"], default: "Private" },
  { key: "lastViewed", label: "Last viewed", default: "—" },
];

export default function DashboardsPage() {
  return (
    <ModulePage<DashboardItem>
      module="Dashboards" moduleKey="dashboards" idPrefix="DB" icon={BarChart3}
      description="Custom dashboard library"
      columns={columns} createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `Owner · ${r.owner}`, fields: [
        { label: "Components", value: String(r.components) }, { label: "Shared", value: r.shared }] })}
    />
  );
}
