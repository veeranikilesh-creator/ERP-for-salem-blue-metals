"use client";

import { X, Sparkles, MessageSquare, Clock, Link2, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { useShell } from "./shell-context";
import { useAdminStore } from "@/lib/admin-store";

export function RightPanel() {
  const { rightPanelOpen, closeRightPanel, contextRecord, ziaOpen, toggleZia } = useShell();
  const open = rightPanelOpen || ziaOpen;

  if (!open) return null;

  return (
    <aside className="w-80 shrink-0 border-l border-border bg-background flex flex-col">
      <div className="h-10 border-b border-border flex items-center justify-between px-3">
        <div className="flex items-center gap-2 text-xs font-medium">
          {ziaOpen ? (
            <>
              <Sparkles className="h-3.5 w-3.5 text-brand" />
              <span>Sage · AI Assistant</span>
            </>
          ) : (
            <span className="text-muted-foreground uppercase tracking-wider text-[10px]">Record</span>
          )}
        </div>
        <button
          onClick={ziaOpen ? toggleZia : closeRightPanel}
          className="p-1 rounded hover:bg-muted text-muted-foreground"
          aria-label="Close panel"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {ziaOpen ? <ZiaContent /> : <RecordContent record={contextRecord} />}
      </div>
    </aside>
  );
}

type ChatMsg = { role: "user" | "sage"; text: string };

function ZiaContent() {
  const pushNotice = useAdminStore((s) => s.pushNotice);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  const suggestions = [
    "Summarize this week's pipeline movement",
    "Which leads are most likely to convert?",
    "Show accounts with no activity in 30 days",
    "List overdue invoices",
  ];

  const ask = async (q: string) => {
    if (!q.trim()) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setBusy(true);
    await new Promise((r) => setTimeout(r, 700));
    const data = useAdminStore.getState().data;
    const reply = synthesize(q, data);
    setMessages((m) => [...m, { role: "sage", text: reply }]);
    pushNotice("Sage answered", q.slice(0, 60));
    setBusy(false);
  };

  return (
    <>
      {messages.length === 0 && (
        <div className="rounded-md border border-border p-3 bg-muted/30">
          <div className="text-[11px] text-muted-foreground mb-2 uppercase tracking-wider">
            Try asking
          </div>
          <div className="space-y-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => ask(s)}
                className="w-full text-left text-xs px-2 py-1.5 rounded hover:bg-background border border-transparent hover:border-border"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {messages.map((m, i) => (
        <div
          key={i}
          className={`rounded-md px-3 py-2 text-xs ${
            m.role === "user"
              ? "bg-brand/10 text-foreground ml-6"
              : "bg-muted/40 mr-6 border border-border"
          }`}
        >
          {m.role === "sage" && (
            <div className="flex items-center gap-1 text-[10px] text-brand mb-1">
              <Sparkles className="h-3 w-3" /> Sage
            </div>
          )}
          <div className="whitespace-pre-wrap">{m.text}</div>
        </div>
      ))}

      {busy && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Loader2 className="h-3 w-3 animate-spin" /> Sage is thinking…
        </div>
      )}

      <div className="border-t border-border pt-3">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && ask(input)}
            placeholder="Ask Sage anything…"
            disabled={busy}
            className="flex-1 h-9 px-3 rounded-md border border-border bg-background focus:border-brand outline-none text-xs"
          />
          <button
            onClick={() => ask(input)}
            disabled={busy || !input.trim()}
            className="h-9 px-3 rounded-md bg-brand text-brand-foreground hover:opacity-90 disabled:opacity-50 inline-flex items-center"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  );
}

function synthesize(q: string, data: Record<string, unknown[]>): string {
  const ql = q.toLowerCase();
  if (ql.includes("pipeline") || ql.includes("deal")) {
    const deals = (data.deals ?? []) as { stage?: string; amount?: string }[];
    const stages: Record<string, number> = {};
    deals.forEach((d) => {
      const s = d.stage ?? "Unknown";
      stages[s] = (stages[s] ?? 0) + 1;
    });
    return `You have ${deals.length} open deals across ${Object.keys(stages).length} stages:\n${Object.entries(stages)
      .map(([s, n]) => `· ${s}: ${n}`)
      .join("\n")}\n\nFocus this week: Negotiation deals — they're closest to close.`;
  }
  if (ql.includes("lead")) {
    const leads = (data.leads ?? []) as { status?: string; name?: string; company?: string }[];
    const qualified = leads.filter((l) => l.status === "Qualified");
    return `${leads.length} leads in the system. ${qualified.length} are Qualified and ready for sales follow-up:\n${qualified
      .slice(0, 5)
      .map((l) => `· ${l.name} (${l.company})`)
      .join("\n")}`;
  }
  if (ql.includes("overdue") || ql.includes("invoice")) {
    const inv = (data.invoices ?? []) as { number?: string; customer?: string; amount?: string; status?: string }[];
    const od = inv.filter((i) => i.status === "Overdue");
    return od.length === 0
      ? "Good news — no overdue invoices."
      : `${od.length} overdue invoice${od.length > 1 ? "s" : ""}:\n${od.map((i) => `· ${i.number} · ${i.customer} · ${i.amount}`).join("\n")}`;
  }
  if (ql.includes("activity") || ql.includes("inactiv")) {
    const acc = (data.accounts ?? []) as { name?: string }[];
    return `${acc.length} accounts total. Run the "Account Health Score" report to see who's gone quiet.`;
  }
  if (ql.includes("stock") || ql.includes("inventory")) {
    const alerts = (data["stock-alerts"] ?? []) as { name?: string; severity?: string }[];
    return alerts.length === 0
      ? "Inventory looks healthy — no items below reorder."
      : `${alerts.length} stock alert${alerts.length > 1 ? "s" : ""} active:\n${alerts.map((a) => `· ${a.name} (${a.severity})`).join("\n")}`;
  }
  return `I scanned ${Object.values(data).reduce((a, b) => a + b.length, 0)} records. Try asking about pipeline, leads, overdue invoices, or stock.`;
}

function RecordContent({
  record,
}: {
  record: { title: string; subtitle?: string; fields?: { label: string; value: string }[] } | null;
}) {
  if (!record) {
    return (
      <div className="text-xs text-muted-foreground text-center py-8">
        Select a record to see its details here.
      </div>
    );
  }
  return (
    <>
      <div>
        <div className="text-sm font-medium">{record.title}</div>
        {record.subtitle && <div className="text-xs text-muted-foreground">{record.subtitle}</div>}
      </div>

      {record.fields && (
        <div className="space-y-2">
          {record.fields.map((f) => (
            <div key={f.label} className="text-xs">
              <div className="text-muted-foreground text-[10px] uppercase tracking-wider">{f.label}</div>
              <div>{f.value}</div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3 pt-2 border-t border-border">
        <div className="flex items-center gap-2 text-xs">
          <Clock className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-muted-foreground">Activity timeline coming soon</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <MessageSquare className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-muted-foreground">Notes & calls log</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <Link2 className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-muted-foreground">Related lists</span>
        </div>
      </div>
    </>
  );
}
