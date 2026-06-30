"use client";

import { useState } from "react";
import { Plus, Handshake, Trophy, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

type Deal = {
  id: string;
  company: string;
  value: string;
  contact: string;
  due: string;
};

type Column = {
  key: string;
  label: string;
  accent?: "brand" | "green";
  deals: Deal[];
};

const initialColumns: Column[] = [
  {
    key: "prospecting",
    label: "Prospecting",
    deals: [
      { id: "d1", company: "Tata Consultancy", value: "₹18,000", contact: "Ramesh V.", due: "Jul 15" },
      { id: "d2", company: "Mahindra Group", value: "₹6,400", contact: "Divya K.", due: "Aug 1" },
      { id: "d3", company: "Larsen & Toubro", value: "₹24,200", contact: "Karthik R.", due: "Aug 12" },
    ],
  },
  {
    key: "qualified",
    label: "Qualified",
    deals: [
      { id: "d4", company: "Infosys BPM", value: "₹8,400", contact: "Anita S.", due: "Jun 30" },
      { id: "d5", company: "HDFC Securities", value: "₹11,000", contact: "Mohan R.", due: "Jul 5" },
    ],
  },
  {
    key: "proposal",
    label: "Proposal Sent",
    deals: [
      { id: "d6", company: "Bajaj Finserv", value: "₹24,000", contact: "Suresh B.", due: "Jun 25" },
    ],
  },
  {
    key: "negotiation",
    label: "Negotiation",
    deals: [
      { id: "d7", company: "Wipro Ltd.", value: "₹36,000", contact: "Kavitha M.", due: "Jun 22" },
    ],
  },
  {
    key: "won",
    label: "Won",
    accent: "green",
    deals: [
      { id: "d8", company: "HCL Technologies", value: "₹14,800", contact: "Closed", due: "Jun 14" },
      { id: "d9", company: "Stark Industries", value: "₹48,500", contact: "Closed", due: "Jun 10" },
    ],
  },
];

export function SalesPipeline() {
  const [columns] = useState(initialColumns);
  const totalPipeline = columns
    .flatMap((c) => c.deals)
    .reduce((sum, d) => sum + parseFloat(d.value.replace(/[^0-9.]/g, "")), 0);
  const wonCount = columns.find((c) => c.key === "won")?.deals.length ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center brand-glow">
          <Handshake className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight neon-orange">Sales Pipeline</h1>
          <p className="text-sm text-muted-foreground">Kanban view across all active deals.</p>
        </div>
        <Button
          onClick={() =>
            toast.info("Add Deal", { description: "Deal creation form is not yet available." })
          }
          className="btn-shimmer ml-auto bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
        >
          <Plus className="h-4 w-4" /> Add Deal
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground font-medium">Total Deals</p>
            <p className="text-2xl font-bold tracking-tight mt-1">
              {columns.flatMap((c) => c.deals).length}
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground font-medium">Pipeline Value</p>
            <p className="text-2xl font-bold tracking-tight mt-1">
              ₹{(totalPipeline / 1000).toFixed(1)}K
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground font-medium">Won (MTD)</p>
            <p className="text-2xl font-bold tracking-tight mt-1 flex items-center gap-2">
              {wonCount}
              <Trophy className="h-5 w-5 text-emerald-500" />
            </p>
          </CardContent>
        </Card>
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground font-medium">Active Contacts</p>
            <p className="text-2xl font-bold tracking-tight mt-1 flex items-center gap-2">
              1,840
              <Phone className="h-5 w-5 text-[color:var(--accent2)]" />
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {columns.map((col) => (
          <div key={col.key} className="min-w-[240px] flex-shrink-0">
            <div className="flex items-center gap-2 mb-3 px-1">
              <span
                className={`text-xs font-semibold uppercase tracking-widest ${
                  col.accent === "green" ? "text-emerald-500" : "text-muted-foreground"
                }`}
              >
                {col.label}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                {col.deals.length}
              </span>
            </div>
            <div className="space-y-2">
              {col.deals.map((d) => (
                <Card
                  key={d.id}
                  className={`glass-card cursor-glow !bg-transparent rounded-lg cursor-pointer ${
                    col.accent === "green" ? "opacity-80" : ""
                  }`}
                  onClick={() =>
                    toast.info(d.company, { description: `${d.value} · contact ${d.contact}` })
                  }
                >
                  <CardContent className="p-3.5">
                    <div className="text-sm font-semibold text-foreground">{d.company}</div>
                    <div
                      className={`text-xs font-semibold mt-1 ${
                        col.accent === "green" ? "text-emerald-500" : "text-brand"
                      }`}
                    >
                      {d.value}
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-1.5">
                      {d.contact} · Due {d.due}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
