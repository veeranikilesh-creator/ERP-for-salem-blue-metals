"use client";
import { Package } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Product } from "@/lib/demo-data";

const columns: Column<Product>[] = [
  { key: "code", label: "Code", render: (r) => <span className="font-mono text-[10px]">{r.code}</span> },
  { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "category", label: "Category" },
  { key: "unitPrice", label: "Price" },
  { key: "stock", label: "Stock", render: (r) => r.stock.toLocaleString() },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${r.status === "Active" ? "bg-emerald-500/10 text-emerald-600" : "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "code", label: "Code", required: true, placeholder: "PRD-XXX" },
  { key: "name", label: "Name", required: true },
  { key: "category", label: "Category", type: "select", options: ["SaaS", "Services", "Support", "Hardware"] },
  { key: "unitPrice", label: "Unit price" },
  { key: "stock", label: "Stock", type: "number", default: "0" },
  { key: "status", label: "Status", type: "select", options: ["Active", "Discontinued"], default: "Active" },
];

export default function ProductsPage() {
  return (
    <ModulePage<Product>
      module="Products" moduleKey="products" idPrefix="P" icon={Package}
      description="Catalog of items you sell"
      columns={columns} kanbanField="category" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.code} · ${r.category}`, fields: [
        { label: "Unit price", value: r.unitPrice }, { label: "Stock", value: String(r.stock) }, { label: "Status", value: r.status }] })}
    />
  );
}
