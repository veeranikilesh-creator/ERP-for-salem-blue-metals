"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, ArrowLeft, Terminal, Shield, Users, Zap } from "lucide-react";
import { useERPStore, type UserRole } from "@/lib/erp-store";
import { getAccent } from "@/lib/portal-theme";

type Props = {
  portal: "staff" | "admin";
};

export function SecurityCheckpoint({ portal }: Props) {
  const router = useRouter();
  const { isAuthenticated, authChecked, refreshSession, login, logout } = useERPStore();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const isAdminPortal = portal === "admin";
  const accent = getAccent(isAdminPortal ? "admin" : "user");

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (!authChecked || !isAuthenticated) return;
    const role = useERPStore.getState().userRole;
    if (isAdminPortal && role === "admin") {
      router.replace("/admin");
    } else if (!isAdminPortal && role !== "admin") {
      router.replace(role === "manager" ? "/manager" : "/user");
    }
  }, [authChecked, isAuthenticated, isAdminPortal, router]);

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
    if (isAdminPortal && result.role !== "admin") {
      await logout();
      setError("[AUTH_FAILURE]: This portal is for administrators only.");
      return;
    }
    if (!isAdminPortal && result.role === "admin") {
      await logout();
      setError("[AUTH_FAILURE]: Admin accounts must use the Admin Portal.");
      return;
    }
    const role = result.role as UserRole;
    router.replace(
      role === "admin" ? "/admin" : role === "manager" ? "/manager" : "/user",
    );
  };

  const Icon = isAdminPortal ? Shield : Users;
  const placeholderId = isAdminPortal ? "admin@sasha-erp.local" : "manager or user";

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-4 overflow-hidden">
      {/* Grid background */}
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
          {isAdminPortal && (
            <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-[repeating-linear-gradient(45deg,#f59e0b,#f59e0b_8px,#18181b_8px,#18181b_16px)] opacity-70" />
          )}

          {/* Brand header */}
          <div className="px-6 py-4 border-b border-zinc-800/60 flex items-center gap-3">
            <Terminal className="h-4 w-4 text-zinc-400" />
            <div className="font-mono text-sm">
              <span className="text-zinc-100">SASHA</span>
              <span className="text-zinc-500"> // </span>
              <span className="text-zinc-400">ERP</span>
            </div>
          </div>

          <div className="p-6">
            <div
              className={`font-mono text-[10px] tracking-[0.25em] uppercase mb-2 ${accent.text}`}
            >
              [ Security Checkpoint ]
            </div>
            <h1 className="text-xl font-semibold mb-1 flex items-center gap-2">
              <Icon className={`h-5 w-5 ${accent.text}`} />
              {isAdminPortal ? "Administrator Access" : "Staff Access"}
            </h1>
            <p className="text-sm text-zinc-400 mb-6">
              {isAdminPortal
                ? "Sign-in is logged and monitored."
                : "Please authenticate your credentials below."}
            </p>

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
                  placeholder={placeholderId}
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
                {busy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Zap className="h-3.5 w-3.5" />
                )}
                {busy ? "Authenticating…" : "Initiate Secure Session"}
              </button>
            </form>

            {/* Demo creds */}
            <div className="mt-6 pt-4 border-t border-zinc-800/60">
              <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-2">
                [ Demo Credentials ]
              </div>
              {isAdminPortal ? (
                <div className="font-mono text-xs text-zinc-400">
                  admin / <span className="text-amber-300">admin123</span>
                </div>
              ) : (
                <div className="space-y-1 font-mono text-xs text-zinc-400">
                  <div>
                    manager / <span className="text-emerald-300">manager123</span>
                  </div>
                  <div>
                    user / <span className="text-indigo-300">user123</span>
                  </div>
                </div>
              )}
            </div>

            {/* Cross-link */}
            <div className="mt-4 pt-4 border-t border-zinc-800/60 text-center">
              <Link
                href={isAdminPortal ? "/login" : "/admin/login"}
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500 hover:text-zinc-300"
              >
                {isAdminPortal ? (
                  <>
                    <Users className="h-3 w-3" /> Switch to Staff Access
                  </>
                ) : (
                  <>
                    <Shield className="h-3 w-3" /> Switch to Admin Access
                  </>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
