"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Shield,
  Users,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Terminal,
  Activity,
} from "lucide-react";
import { useERPStore } from "@/lib/erp-store";
import { getAccent } from "@/lib/portal-theme";

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, authChecked, userRole, refreshSession } = useERPStore();

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const portalPath =
    userRole === "admin" ? "/admin" : userRole === "manager" ? "/manager" : "/user";
  const accent = getAccent(userRole);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* Grid background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1f1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Top bar */}
      <nav className="relative z-10 border-b border-zinc-800/60 bg-zinc-950/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-900 border border-zinc-700/60 flex items-center justify-center">
              <Terminal className="h-4 w-4 text-zinc-300" />
            </div>
            <div className="font-mono text-sm tracking-tight">
              <span className="text-zinc-100">SASHA</span>
              <span className="text-zinc-500"> // </span>
              <span className="text-zinc-400">ERP</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            System Online
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12 text-center">
        <div className="font-mono text-[10px] tracking-[0.3em] text-zinc-500 mb-6 uppercase">
          [ command center ]
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
          <span className="text-zinc-100">Run the entire</span>
          <br />
          <span className="bg-gradient-to-r from-amber-300 via-emerald-300 to-indigo-300 bg-clip-text text-transparent">
            operation from one terminal.
          </span>
        </h1>
        <p className="mt-6 text-zinc-400 max-w-2xl mx-auto">
          Three role-scoped portals. One secure data hub. Select your access doorway
          below.
        </p>
      </section>

      {/* Doorways */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        {authChecked && isAuthenticated ? (
          <div className="text-center">
            <button
              onClick={() => router.push(portalPath)}
              className={`group inline-flex items-center gap-3 px-8 py-4 rounded-lg bg-zinc-900/60 backdrop-blur-md border ${accent.border} ${accent.text} font-mono uppercase tracking-widest text-sm ${accent.glow} hover:scale-[1.02] transition-all`}
            >
              ⚡ Launch {accent.label} Portal
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-5 gap-6">
            {/* Staff Portal (left, larger) */}
            <Link
              href="/login"
              className="md:col-span-3 group relative overflow-hidden rounded-2xl bg-zinc-950/40 backdrop-blur-md border border-indigo-500/30 hover:border-indigo-400/60 transition-all hover:shadow-[0_0_30px_rgba(129,140,248,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-60" />
              <div className="relative p-8 h-full flex flex-col justify-between min-h-[340px]">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-indigo-400 uppercase">
                      [ Staff Portal ]
                    </span>
                    <Users className="h-5 w-5 text-indigo-400" />
                  </div>
                  <h3 className="text-3xl font-semibold text-zinc-100 mb-2">
                    Manager &amp; Employee
                  </h3>
                  <p className="text-zinc-400 max-w-md">
                    Tasks, leaves, payslips, approvals and team chat. Your daily
                    operations cockpit.
                  </p>
                </div>

                {/* Micro-preview */}
                <div className="mt-6 space-y-2 font-mono text-xs">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-zinc-500">[TASK]</span> Review Q2 budget
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Activity className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-zinc-500">[LEAVE]</span> 3 pending approvals
                  </div>
                  <div className="flex items-center gap-2 text-zinc-400">
                    <MessageSquare className="h-3.5 w-3.5 text-indigo-400" />
                    <span className="text-zinc-500">[CHAT]</span> 7 new messages
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2 text-indigo-400 font-mono text-sm uppercase tracking-widest group-hover:gap-3 transition-all">
                  Enter <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>

            {/* Admin Portal (right, hazard) */}
            <Link
              href="/admin/login"
              className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-zinc-950/40 backdrop-blur-md border-2 border-amber-500/40 hover:border-amber-400/70 transition-all hover:shadow-[0_0_30px_rgba(245,158,11,0.25)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-transparent to-transparent opacity-60" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-[repeating-linear-gradient(45deg,#f59e0b,#f59e0b_8px,#18181b_8px,#18181b_16px)] opacity-70" />
              <div className="relative p-8 h-full flex flex-col justify-between min-h-[340px]">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-amber-400 uppercase">
                      [ Restricted ]
                    </span>
                    <Shield className="h-5 w-5 text-amber-400" />
                  </div>
                  <h3 className="text-2xl font-semibold text-zinc-100 mb-2">
                    Admin Portal
                  </h3>
                  <p className="text-zinc-400 text-sm">
                    Full system control. Audited access.
                  </p>
                </div>

                {/* Terminal stream */}
                <TerminalStream />

                <div className="mt-6 flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-widest group-hover:gap-3 transition-all">
                  ⚡ Initiate <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-800/60 bg-zinc-950/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
          <div>© {new Date().getFullYear()} Sasha ERP // v0.3</div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-zinc-300">
              Staff Access
            </Link>
            <Link href="/admin/login" className="hover:text-amber-400">
              Admin Access
            </Link>
            <a
              href="mailto:info.sashainfinity@gmail.com"
              className="hover:text-zinc-300"
            >
              Comms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function TerminalStream() {
  const lines = [
    { label: "[SYS]", text: "ACCESS CONTROL READY", color: "text-emerald-400" },
    { label: "[DB]", text: "23 tables · 248 rows", color: "text-zinc-400" },
    { label: "[NET]", text: "0 anomalies detected", color: "text-zinc-400" },
    { label: "[OK]", text: "Standing by…", color: "text-amber-400" },
  ];
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setVisible((v) => Math.min(v + 1, lines.length));
    }, 450);
    return () => clearInterval(t);
  }, [lines.length]);

  return (
    <div className="mt-6 font-mono text-[10px] space-y-1 bg-black/40 border border-amber-900/40 rounded-md p-3">
      {lines.slice(0, visible).map((l, i) => (
        <div key={i} className="flex gap-2">
          <span className={l.color}>{l.label}</span>
          <span className="text-zinc-400">{l.text}</span>
        </div>
      ))}
      {visible < lines.length && (
        <span className="inline-block h-2 w-1.5 bg-amber-400 animate-pulse" />
      )}
    </div>
  );
}
