"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

type Props = {
  title: string;
  value: number;
  display?: (n: number) => string;
  change: string;
  trend: "up" | "down";
  description: string;
  icon: LucideIcon;
  spark: number[];
  onClick?: () => void;
};

function useCountUp(target: number, durationMs = 900) {
  const [v, setV] = useState(0);
  const start = useRef<number | null>(null);
  const from = useRef(0);

  useEffect(() => {
    from.current = v;
    start.current = null;
    let raf = 0;
    const step = (ts: number) => {
      if (start.current === null) start.current = ts;
      const t = Math.min(1, (ts - start.current) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = from.current + (target - from.current) * eased;
      setV(next);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, durationMs]);

  return v;
}

export function KpiCard({
  title,
  value,
  display,
  change,
  trend,
  description,
  icon: Icon,
  spark,
  onClick,
}: Props) {
  const animated = useCountUp(value);
  const data = spark.map((y, i) => ({ x: i, y }));

  return (
    <Card
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (!onClick) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`glass-card cursor-glow !bg-transparent rounded-xl ${onClick ? "cursor-pointer focus:outline-none focus:ring-2 focus:ring-[color:var(--brand)]/40" : ""}`}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground font-medium">{title}</p>
            <p className="text-2xl font-bold tracking-tight tabular-nums">
              {display ? display(animated) : Math.round(animated).toLocaleString()}
            </p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center shrink-0">
            <Icon className="h-5 w-5 text-brand" />
          </div>
        </div>

        <div className="mt-3 h-10 -mx-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <YAxis hide domain={["dataMin - 1", "dataMax + 1"]} />
              <Line
                type="monotone"
                dataKey="y"
                stroke="var(--brand)"
                strokeWidth={2}
                dot={false}
                isAnimationActive
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center gap-2 mt-2">
          {trend === "up" ? (
            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-red-500" />
          )}
          <span className={`text-xs font-semibold ${trend === "up" ? "text-emerald-500" : "text-red-500"}`}>
            {change}
          </span>
          <span className="text-xs text-muted-foreground">{description}</span>
        </div>
      </CardContent>
    </Card>
  );
}
