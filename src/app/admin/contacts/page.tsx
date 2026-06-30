"use client";
import { Users } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Contact } from "@/lib/demo-data";

const columns: Column<Contact>[] = [
  { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "title", label: "Title" },
  { key: "account", label: "Account" },
  { key: "email", label: "Email", render: (r) => <span className="text-muted-foreground">{r.email}</span> },
  { key: "phone", label: "Phone" },
  { key: "owner", label: "Owner" },
];

const createFields: CreateField[] = [
  { key: "name", label: "Name", required: true },
  { key: "title", label: "Title" },
  { key: "account", label: "Account" },
  { key: "email", label: "Email", type: "email", required: true },
  { key: "phone", label: "Phone" },
  { key: "owner", label: "Owner", default: "Unassigned" },
];

export default function ContactsPage() {
  return (
    <ModulePage<Contact>
      module="Contacts" moduleKey="contacts" idPrefix="C" icon={Users}
      description="People in your network"
      columns={columns} createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.title} · ${r.account}`, fields: [
        { label: "Email", value: r.email }, { label: "Phone", value: r.phone }, { label: "Owner", value: r.owner }] })}
    />
  );
}
