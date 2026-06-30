"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { LucideIcon } from "lucide-react";

type DemoColumn = { key: string; label: string; align?: "left" | "right" };

type Props = {
  title: string;
  module: string;
  description: string;
  icon: LucideIcon;
  bullets?: string[];
  stats?: { label: string; value: string }[];
  columns?: DemoColumn[];
  rows?: Array<Record<string, string | number>>;
};

const statusBadge = (val: string) => {
  const v = val.toLowerCase();
  if (["approved", "paid", "active", "passed", "completed", "in stock"].includes(v))
    return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
  if (["pending", "open", "in review", "scheduled", "low stock"].includes(v))
    return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
  if (["rejected", "overdue", "failed", "out of stock"].includes(v))
    return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
  return "bg-muted text-muted-foreground";
};

export function PlaceholderScreen({
  title,
  module,
  description,
  icon: Icon,
  bullets,
  stats,
  columns,
  rows,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center brand-glow">
          <Icon className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight neon-orange">{title}</h1>
          <p className="text-sm text-muted-foreground">{module}</p>
        </div>
        <Badge variant="secondary" className="ml-auto text-[10px] uppercase tracking-widest">
          Demo
        </Badge>
      </div>

      {stats && stats.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label} className="glass-card cursor-glow !bg-transparent rounded-xl">
              <CardContent className="p-5">
                <p className="text-sm text-muted-foreground font-medium">{s.label}</p>
                <p className="text-2xl font-bold tracking-tight mt-1">{s.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {columns && rows && rows.length > 0 && (
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardHeader>
            <CardTitle className="text-base">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  {columns.map((c) => (
                    <TableHead
                      key={c.key}
                      className={`text-xs font-semibold ${c.align === "right" ? "text-right" : ""}`}
                    >
                      {c.label}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row, i) => (
                  <TableRow key={i} className="hover:bg-muted/50">
                    {columns.map((c) => {
                      const v = row[c.key];
                      const str = String(v ?? "");
                      if (c.key === "status") {
                        return (
                          <TableCell key={c.key}>
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${statusBadge(str)}`}
                            >
                              {str}
                            </span>
                          </TableCell>
                        );
                      }
                      return (
                        <TableCell
                          key={c.key}
                          className={`text-sm ${c.align === "right" ? "text-right font-medium" : ""}`}
                        >
                          {str}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {bullets && bullets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">What this screen will do</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
