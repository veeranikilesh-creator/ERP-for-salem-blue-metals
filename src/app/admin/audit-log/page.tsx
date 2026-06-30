"use client";
import { History } from "lucide-react";
import { ModulePage, Column } from "@/components/admin/module-page";
import { AuditLog } from "@/lib/demo-data";

const columns: Column<AuditLog>[] = [
  { key: "when", label: "When", render: (r) => <span className="font-mono text-[11px]">{r.when}</span> },
  { key: "actor", label: "Actor", render: (r) => <span className="font-medium">{r.actor}</span> },
  { key: "action", label: "Action", render: (r) => <span className="font-mono text-[11px] text-brand">{r.action}</span> },
  { key: "target", label: "Target" },
  { key: "ip", label: "IP", render: (r) => <span className="font-mono text-[10px] text-muted-foreground">{r.ip}</span> },
];

export default function AuditLogPage() {
  return (
    <ModulePage<AuditLog>
      module="Audit Log" moduleKey="audit-log" icon={History}
      description="Every change, every actor — read only"
      columns={columns}
      toRecord={(r) => ({ title: r.action, subtitle: r.target, fields: [
        { label: "Actor", value: r.actor }, { label: "When", value: r.when }, { label: "IP", value: r.ip }] })}
    />
  );
}
