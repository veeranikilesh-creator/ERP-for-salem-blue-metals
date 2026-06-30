"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, Terminal, Shield, Users, User as UserIcon, Zap } from "lucide-react";
import { useERPStore, type UserRole } from "@/lib/erp-store";
import { getAccent } from "@/lib/portal-theme";

type Props = {
  portal: "admin" | "manager" | "user";
};

const portalMeta: Record<
  Props["portal"],
  {
    label: string;
    title: string;
    sub: string;
    placeholder: string;
    role: UserRole;
    icon: typeof Users;
    homePath: string;
    demoUsername: string;
    demoPassword: string;
    otherLinks: Array<{ href: string; label: string; icon: typeof Users }>;
  }
> = {
  admin: {
    label: "Admin",
    title: "Administrator Access",
    sub: "Sign-in is logged and monitored.",
    placeholder: "admin@sasha-erp.local",
    role: "admin",
    icon: Shield,
    homePath: "/admin",
    demoUsername: "admin",
    demoPassword: "admin123",
    otherLinks: [
      { href: "/login", label: "Manager Access", icon: Users },
      { href: "/user/login", label: "Employee Access", icon: UserIcon },
    ],
  },
  manager: {
    label: "Manager",
    title: "Manager Access",
    sub: "Authenticate to enter the team cockpit.",
    placeholder: "manager",
    role: "manager",
    icon: Users,
    homePath: "/manager",
    demoUsername: "manager",
    demoPassword: "manager123",
    otherLinks: [
      { href: "/admin/login", label: "Admin Access", icon: Shield },
      { href: "/user/login", label: "Employee Access", icon: UserIcon },
    ],
  },
  user: {
    label: "Employee",
    title: "Employee Access",
    sub: "Sign in to your workspace.",
    placeholder: "user",
    role: "user",
    icon: UserIcon,
    homePath: "/user",
    demoUsername: "user",
    demoPassword: "user123",
    otherLinks: [
      { href: "/login", label: "Manager Access", icon: Users },
      { href: "/admin/login", label: "Admin Access", icon: Shield },
    ],
  },
};

export function SecurityCheckpoint({ portal }: Props) {
  const router = useRouter();
  const { isAuthenticated, authChecked, refreshSession, login, logout } = useERPStore();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const meta = portalMeta[portal];
  const accent = getAccent(meta.role);
  const Icon = meta.icon;

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (!authChecked || !isAuthenticated) return;
    const role = useERPStore.getState().userRole;
    if (role === meta.role) {
      router.replace(meta.homePath);
    }
  }, [authChecked, isAuthenticated, meta.role, meta.homePath, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const result = await login(identifier, password);
    setBusy(false);
    if (!result.ok) {
      setError(`[AUTH_FAILURE]: ${result.error ?? "Login failed"}`);
      return;
    }
    if (result.role !== meta.role) {
      await logout();
      const correctPath =
        result.role === "admin"
          ? "/admin/login"
          : result.role === "manager"
            ? "/login"
            : "/user/login";
      setError(
        `[AUTH_FAILURE]: This portal is for ${meta.label}s only. Your account belongs to ${correctPath}.`,
      );
      return;
    }
    router.replace(meta.homePath);
  };

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1f1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_60%,transparent_100%)]" />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300 mb-4"
        >
          <ArrowLeft className="h-3 w-3" /> Back to root
        </Link>

        <div
          className={`relative rounded-2xl bg-zinc-950/60 backdrop-blur-md border ${accent.border} ${accent.glow}`}
        >
          {portal === "admin" && (
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-[repeating-linear-gradient(45deg,#f59e0b,#f59e0b_8px,#18181b_8px,#18181b_16px)] opacity-70" />
          )}

          <div className="px-6 py-4 border-b border-zinc-800/60 flex items-center gap-3">
            <Terminal className="h-4 w-4 text-zinc-400" />
            <div className="font-mono text-sm">
              <span className="text-zinc-100">SASHA</span>
              <span className="text-zinc-500"> // </span>
              <span className="text-zinc-400">ERP</span>
            </div>
          </div>

          <div className="p-6">
            <div className={`font-mono text-[10px] tracking-[0.25em] uppercase mb-2 ${accent.text}`}>
              [ Security Checkpoint ]
            </div>
            <h1 className="text-xl font-semibold mb-1 flex items-center gap-2">
              <Icon className={`h-5 w-5 ${accent.text}`} />
              {meta.title}
            </h1>
            <p className="text-sm text-zinc-400 mb-6">{meta.sub}</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="identifier"
                  className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1.5"
                >
                  Identifier
                </label>
                <input
                  id="identifier"
                  type="text"
                  autoComplete="username"
                  autoFocus
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={meta.placeholder}
                  required
                  className={`w-full rounded-md bg-zinc-900/60 border border-zinc-800/80 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 font-mono outline-none ${accent.ring} focus:border-transparent transition`}
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1.5"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className={`w-full rounded-md bg-zinc-900/60 border border-zinc-800/80 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 font-mono outline-none ${accent.ring} focus:border-transparent transition`}
                />
              </div>

              {error && (
                <div className="rounded-md border border-rose-500/30 bg-rose-950/30 px-3 py-2 font-mono text-xs text-rose-400">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className={`w-full rounded-md border ${accent.border} ${accent.text} bg-zinc-900/40 hover:bg-zinc-900/70 font-mono text-xs uppercase tracking-widest py-3 inline-flex items-center justify-center gap-2 transition-all ${accent.glow} disabled:opacity-60`}
              >
                {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Zap className="h-3.5 w-3.5" />}
                {busy ? "Authenticating…" : "Initiate Secure Session"}
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-zinc-800/60">
              <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                [ Demo Credentials ]
              </div>
              <div className="font-mono text-xs text-zinc-400">
                {meta.demoUsername} / <span className={accent.text}>{meta.demoPassword}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-800/60 flex items-center justify-center gap-5">
              {meta.otherLinks.map((l) => {
                const LIcon = l.icon;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300"
                  >
                    <LIcon className="h-3 w-3" /> {l.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
