import { cn } from "@/lib/utils";

type Tone = "good" | "warn" | "bad" | "info" | "muted";

const TONE_CLASSES: Record<Tone, string> = {
  good: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  warn: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  bad: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  info: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  muted: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

const STATUS_TONE: Record<string, Tone> = {
  paid: "good",
  active: "good",
  "in stock": "good",
  approved: "good",
  completed: "good",
  pending: "warn",
  reorder: "warn",
  draft: "warn",
  "low stock": "warn",
  "on-leave": "warn",
  overdue: "bad",
  terminated: "bad",
  "out of stock": "bad",
  rejected: "bad",
  cancelled: "bad",
};

export function StatusPill({
  value,
  tone,
  className,
}: {
  value: string;
  tone?: Tone;
  className?: string;
}) {
  const resolved = tone ?? STATUS_TONE[value.toLowerCase()] ?? "muted";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-mono text-[10px] uppercase tracking-wider",
        TONE_CLASSES[resolved],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {value}
    </span>
  );
}
