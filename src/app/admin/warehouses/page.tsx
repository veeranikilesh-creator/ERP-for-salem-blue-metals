"use client";
import { Warehouse as WarehouseIcon } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Warehouse } from "@/lib/demo-data";

const columns: Column<Warehouse>[] = [
  { key: "code", label: "Code", render: (r) => <span className="font-mono text-[11px]">{r.code}</span> },
  { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "city", label: "City" },
  { key: "capacity", label: "Capacity", render: (r) => r.capacity.toLocaleString() },
  { key: "utilization", label: "Utilization" },
];

const createFields: CreateField[] = [
  { key: "code", label: "Code", required: true, placeholder: "WH-XXX" },
  { key: "name", label: "Name", required: true },
  { key: "city", label: "City" },
  { key: "capacity", label: "Capacity", type: "number", default: "1000" },
  { key: "utilization", label: "Utilization", default: "0%" },
];

export default function WarehousesPage() {
  return (
    <ModulePage<Warehouse>
      module="Warehouses" moduleKey="warehouses" idPrefix="W" icon={WarehouseIcon}
      description="Physical storage locations"
      columns={columns} createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.code} · ${r.city}`, fields: [
        { label: "Capacity", value: String(r.capacity) }, { label: "Utilization", value: r.utilization }] })}
    />
  );
}
