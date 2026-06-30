"use client";
import { Truck } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Vendor } from "@/lib/demo-data";

const color: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-600",
  "On hold": "bg-amber-500/10 text-amber-600",
  Blocked: "bg-red-500/10 text-red-500",
};

const columns: Column<Vendor>[] = [
  { key: "name", label: "Vendor", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "category", label: "Category" },
  { key: "rating", label: "Rating", render: (r) => `${r.rating} / 5` },
  { key: "city", label: "City" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "name", label: "Name", required: true },
  { key: "category", label: "Category", type: "select", options: ["Electronics", "Logistics", "Stationery", "Hardware", "Cloud Services", "Software"] },
  { key: "rating", label: "Rating (0-5)", type: "number", default: "4.0" },
  { key: "city", label: "City" },
  { key: "status", label: "Status", type: "select", options: ["Active", "On hold", "Blocked"], default: "Active" },
];

export default function VendorsPage() {
  return (
    <ModulePage<Vendor>
      module="Vendors" moduleKey="vendors" idPrefix="V" icon={Truck}
      description="Suppliers and 3rd-party providers"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.category} · ${r.city}`, fields: [
        { label: "Rating", value: `${r.rating} / 5` }, { label: "Status", value: r.status }] })}
    />
  );
}
