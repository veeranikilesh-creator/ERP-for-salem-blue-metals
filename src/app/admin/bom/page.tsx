"use client";
import { Cog } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { BOM } from "@/lib/demo-data";

const color: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-600",
  Draft: "bg-muted text-muted-foreground",
};

const columns: Column<BOM>[] = [
  { key: "code", label: "Code", render: (r) => <span className="font-mono text-[11px]">{r.code}</span> },
  { key: "product", label: "Product", render: (r) => <span className="font-medium">{r.product}</span> },
  { key: "version", label: "Version" },
  { key: "components", label: "Components" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "code", label: "Code", required: true, placeholder: "BOM-XXX-v1" },
  { key: "product", label: "Product", required: true },
  { key: "version", label: "Version", default: "v1.0" },
  { key: "components", label: "Components", type: "number", default: "0" },
  { key: "status", label: "Status", type: "select", options: ["Draft", "Active"], default: "Draft" },
];

export default function BOMPage() {
  return (
    <ModulePage<BOM>
      module="Bill of Materials" moduleKey="bom" idPrefix="B" icon={Cog}
      description="Recipe and component sets"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.product, subtitle: `${r.code} · ${r.version}`, fields: [
        { label: "Components", value: String(r.components) }, { label: "Status", value: r.status }] })}
    />
  );
}
