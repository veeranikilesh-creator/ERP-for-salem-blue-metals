"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Sun,
  Moon,
  Shield,
  Users,
  User as UserIcon,
  Sparkles,
  Lock,
  CircleCheckBig,
  Loader2,
  Quote,
  Star,
} from "lucide-react";
import { useERPStore, type UserRole } from "@/lib/erp-store";

type Props = { portal: "superadmin" | "admin" | "manager" | "employee" };

const portalMeta: Record<
  Props["portal"],
  {
    label: string;
    title: string;
    sub: string;
    placeholder: string;
    role: UserRole;
    homePath: string;
    demoUsername: string;
    demoPassword: string;
    icon: typeof UserIcon;
    otherLinks: { href: string; label: string; icon: typeof UserIcon }[];
  }
> = {
  superadmin: {
    label: "Super Admin",
    title: "Super Admin sign in",
    sub: "Full control over your entire workspace.",
    placeholder: "superadmin@sasha-erp.local",
    role: "superadmin",
    homePath: "/admin",
    demoUsername: "superadmin",
    demoPassword: "superadmin123",
    icon: Shield,
    otherLinks: [
      { href: "/login", label: "Admin sign in", icon: Users },
      { href: "/user/login", label: "Manager sign in", icon: Users },
      { href: "/employee/login", label: "Employee sign in", icon: UserIcon },
    ],
  },
  admin: {
    label: "Admin",
    title: "Admin sign in",
    sub: "Manage your team and operations.",
    placeholder: "admin@sasha-erp.local",
    role: "admin",
    homePath: "/manager",
    demoUsername: "admin",
    demoPassword: "admin123",
    icon: Users,
    otherLinks: [
      { href: "/admin/login", label: "Super Admin sign in", icon: Shield },
      { href: "/user/login", label: "Manager sign in", icon: Users },
      { href: "/employee/login", label: "Employee sign in", icon: UserIcon },
    ],
  },
  manager: {
    label: "Manager",
    title: "Manager sign in",
    sub: "Track your team and approve requests.",
    placeholder: "manager@sasha-erp.local",
    role: "manager",
    homePath: "/user",
    demoUsername: "manager",
    demoPassword: "manager123",
    icon: Users,
    otherLinks: [
      { href: "/admin/login", label: "Super Admin sign in", icon: Shield },
      { href: "/login", label: "Admin sign in", icon: Users },
      { href: "/employee/login", label: "Employee sign in", icon: UserIcon },
    ],
  },
  employee: {
    label: "Employee",
    title: "Employee sign in",
    sub: "Access your tasks, leaves, and payslips.",
    placeholder: "employee@sasha-erp.local",
    role: "employee",
    homePath: "/employee",
    demoUsername: "employee",
    demoPassword: "employee123",
    icon: UserIcon,
    otherLinks: [
      { href: "/admin/login", label: "Super Admin sign in", icon: Shield },
      { href: "/login", label: "Admin sign in", icon: Users },
      { href: "/user/login", label: "Manager sign in", icon: Users },
    ],
  },
};

const VALUE_PROPS = [
  "Real-time dashboards across finance, ops, and sales",
  "Sage AI co-pilot built into every record",
  "Role-based access, audit trail, GDPR/ISO 27001",
  "Live in 4–8 weeks, not 12 months",
];

export function LandingLogin({ portal }: Props) {
  const router = useRouter();
  const { isAuthenticated, authChecked, refreshSession, login, logout } = useERPStore();
  const { theme, resolvedTheme, setTheme } = useTheme();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [themeMounted, setThemeMounted] = useState(false);

  const meta = portalMeta[portal];
  const Icon = meta.icon;

  useEffect(() => setThemeMounted(true), []);
  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (!authChecked || !isAuthenticated) return;
    const role = useERPStore.getState().userRole;
    if (role === meta.role) router.replace(meta.homePath);
  }, [authChecked, isAuthenticated, meta.role, meta.homePath, router]);

  const isDark = themeMounted && (resolvedTheme ?? theme) === "dark";

  const fillDemo = () => {
    setIdentifier(meta.demoUsername);
    setPassword(meta.demoPassword);
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const result = await login(identifier, password);
    setBusy(false);
    if (!result.ok) {
      setError(result.error ?? "Sign in failed.");
      return;
    }
    if (result.role !== meta.role) {
      await logout();
      const correctPath =
        result.role === "superadmin" ? "/admin/login" : result.role === "admin" ? "/login" : result.role === "manager" ? "/user/login" : "/employee/login";
      setError(
        `This portal is for ${meta.label}s. Please sign in via ${correctPath}.`,
      );
      return;
    }
    router.replace(meta.homePath);
  };

  return (
    <div className="min-h-screen bg-background text-foreground grid lg:grid-cols-2">
      <Aside meta={meta} />

      <main className="relative flex flex-col p-6 lg:p-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to home
          </Link>
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="h-8 w-8 rounded-md border border-border hover:border-brand hover:text-brand text-muted-foreground inline-flex items-center justify-center"
            aria-label="Toggle theme"
          >
            {themeMounted ? (
              isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />
            ) : (
              <span className="h-3.5 w-3.5" suppressHydrationWarning />
            )}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center py-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-sm"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-5">
              <Icon className="h-3 w-3 text-brand" />
              {meta.label} portal
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">{meta.title}</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{meta.sub}</p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <Field label="Email or username" htmlFor="identifier">
                <input
                  id="identifier"
                  type="text"
                  autoComplete="username"
                  autoFocus
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={meta.placeholder}
                  required
                  className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-brand"
                />
              </Field>

              <Field label="Password" htmlFor="password">
                <div className="relative">
                  <input
                    id="password"
                    type={showPw ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full h-10 rounded-md border border-border bg-background pl-3 pr-10 text-sm outline-none focus:border-brand"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                    aria-label={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </Field>

              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={fillDemo}
                  className="text-brand hover:underline"
                >
                  Use demo credentials
                </button>
                <button
                  type="button"
                  onClick={() => setError("Password reset link will be emailed shortly.")}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Forgot password?
                </button>
              </div>

              {error && (
                <div className="rounded-md border border-red-500/30 bg-red-500/5 px-3 py-2 text-xs text-red-500">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full h-10 rounded-md bg-brand text-brand-foreground hover:opacity-90 text-sm font-medium inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {busy ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-border">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                Other portals
              </div>
              <div className="flex flex-col gap-1.5">
                {meta.otherLinks.map((l) => {
                  const LinkIcon = l.icon;
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <LinkIcon className="h-3.5 w-3.5" />
                      {l.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="text-[10px] font-mono text-muted-foreground/70 text-center">
          © 2026 SASHA ERP · Encrypted connection
        </div>
      </main>
    </div>
  );
}

function Aside({ meta }: { meta: (typeof portalMeta)[Props["portal"]] }) {
  const Icon = meta.icon;
  return (
    <aside className="relative hidden lg:flex flex-col bg-muted/30 border-r border-border p-10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(700px_400px_at_20%_0%,color-mix(in_oklch,var(--brand)_18%,transparent),transparent_60%),radial-gradient(700px_400px_at_100%_100%,color-mix(in_oklch,var(--brand)_12%,transparent),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--foreground)_5%,transparent)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_50%,#000_50%,transparent_100%)]" />

      <Link href="/" className="relative flex items-center gap-2">
        <div className="h-7 w-7 rounded-md bg-brand/15 flex items-center justify-center">
          <span className="text-brand font-mono text-xs font-bold">S</span>
        </div>
        <span className="font-mono text-sm tracking-tight">SASHA ERP</span>
      </Link>

      <div className="relative mt-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-brand mb-5">
          <Sparkles className="h-3 w-3" /> Q2 2026 · Sage 3.0 live
        </div>
        <h2 className="text-3xl xl:text-4xl font-semibold tracking-tight leading-[1.1]">
          Welcome back to your <span className="text-brand">{meta.label.toLowerCase()}</span> workspace.
        </h2>
        <p className="mt-3 text-sm text-muted-foreground max-w-md">
          {meta.label === "Super Admin"
            ? "Run financials, supply chain, HR, manufacturing, and CRM from one console."
            : meta.label === "Admin"
              ? "Manage your team and operations from a single cockpit."
              : meta.label === "Manager"
                ? "Track team output, approve work, and forecast — all in one place."
                : "Get to your tasks, leave, and payslips in a couple of clicks."}
        </p>

        <ul className="mt-6 space-y-2.5">
          {VALUE_PROPS.map((v) => (
            <li key={v} className="flex items-start gap-2 text-xs">
              <CircleCheckBig className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
              <span>{v}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-xl border border-border bg-background/60 backdrop-blur p-4 max-w-md">
          <div className="flex items-center gap-0.5 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3 text-amber-400 fill-amber-400" />
            ))}
          </div>
          <Quote className="h-4 w-4 text-brand/40 mb-1" />
          <p className="text-xs text-foreground/90">
            “We replaced four tools with SASHA in six weeks. Month-end close dropped from nine days to two.”
          </p>
          <div className="mt-3 text-[10px] text-muted-foreground font-mono uppercase tracking-wider">
            Anil Verma · CFO, Acme Manufacturing
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Lock className="h-3 w-3" /> AES-256
          </span>
          <span className="inline-flex items-center gap-1">
            <Shield className="h-3 w-3" /> SOC 2
          </span>
          <span className="inline-flex items-center gap-1">
            <Icon className="h-3 w-3" /> {meta.label} access
          </span>
        </div>
      </div>
    </aside>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
