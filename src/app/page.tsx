"use client";

import { useEffect, useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Sun,
  Moon,
  Play,
  ArrowRight,
  Check,
  Shield,
  Sparkles,
  Cpu,
  BarChart3,
  Boxes,
  Users,
  Factory,
  TrendingUp,
  Globe2,
  Zap,
  Workflow,
  Code2,
  Lock,
  Award,
  Quote,
  Star,
  Building2,
  ShoppingBag,
  Stethoscope,
  GraduationCap,
  Truck,
  HandCoins,
  Wallet,
  Receipt,
  Calculator,
  IndianRupee,
  ChevronRight,
  CircleCheckBig,
  Target,
  Layers,
} from "lucide-react";
import { useERPStore } from "@/lib/erp-store";

const MODULES = [
  {
    key: "financials",
    label: "Financials",
    icon: Wallet,
    headline: "GST-ready accounting on autopilot",
    description:
      "Bank reconciliations, multi-currency, tax filings, and consolidated reports — built for finance teams that need accuracy without late nights.",
    bullets: ["Real-time P&L", "GST + e-invoicing", "Multi-entity consolidation", "Audit trail"],
  },
  {
    key: "inventory",
    label: "Inventory",
    icon: Boxes,
    headline: "Track every SKU, warehouse, and movement",
    description:
      "Cycle counts, lot tracking, reorder rules, and full traceability from goods receipt to invoice — across as many warehouses as you operate.",
    bullets: ["Multi-warehouse", "Barcode + serial", "Smart reorder", "Live stock value"],
  },
  {
    key: "supply",
    label: "Supply Chain",
    icon: Truck,
    headline: "Procurement to dispatch, end to end",
    description:
      "RFQs, vendor scoring, PO approvals, and shipping integrations — keep upstream and downstream in lock-step.",
    bullets: ["Vendor RFQ", "Approval chains", "3PL connectors", "Landed cost"],
  },
  {
    key: "hr",
    label: "HR & Payroll",
    icon: Users,
    headline: "From hire to retire, fully digital",
    description:
      "Onboarding, attendance, leave, statutory payroll, and performance reviews under one roof — your people ops, simplified.",
    bullets: ["Statutory payroll", "Time + leave", "Performance OKRs", "Self-service portal"],
  },
  {
    key: "manufacturing",
    label: "Manufacturing",
    icon: Factory,
    headline: "BOMs, work orders, and shop-floor visibility",
    description:
      "Plan production, route through workstations, capture quality data, and roll it all back into costing in real time.",
    bullets: ["BOM versioning", "Routing + capacity", "QC checkpoints", "Real-time WIP"],
  },
  {
    key: "crm",
    label: "Sales & CRM",
    icon: TrendingUp,
    headline: "Pipeline that converts, served on a dashboard",
    description:
      "Leads to deals, quotes to invoices — every customer touch in one timeline, with Sage-powered nudges to keep deals moving.",
    bullets: ["Pipeline forecasting", "Quote → invoice", "Email + call sync", "Sage suggestions"],
  },
] as const;

type ModuleKey = (typeof MODULES)[number]["key"];

const FEATURES = [
  {
    eyebrow: "Inventory",
    title: "Real-time stock across every location",
    body: "Watch inventory move in real time. Every receipt, transfer, and dispatch flows into a single, auditable ledger — so finance and ops never argue over numbers again.",
    cta: "Explore Inventory",
    icon: Boxes,
  },
  {
    eyebrow: "Financials",
    title: "Multi-currency, multi-entity, multi-tax",
    body: "Run 20 entities across 8 currencies on one ledger. Auto-translate FX, consolidate intercompany, and file GST and VAT without exporting a single spreadsheet.",
    cta: "Explore Financials",
    icon: HandCoins,
  },
  {
    eyebrow: "Workflow",
    title: "Blueprints that codify how you sell",
    body: "Drag the stages your reps actually use. Add fields, validations, and approvals between stages. Your process becomes the software.",
    cta: "See Blueprints",
    icon: Workflow,
  },
  {
    eyebrow: "Approvals",
    title: "Approvals that don't bottleneck",
    body: "Route purchase orders, expense claims, and discounts on amount, region, or any custom rule. Approve from email, Slack, or your phone — done before lunch.",
    cta: "See Approvals",
    icon: CircleCheckBig,
  },
] as const;

const INDUSTRIES = [
  { name: "Manufacturing", icon: Factory },
  { name: "Distribution", icon: Truck },
  { name: "Retail", icon: ShoppingBag },
  { name: "Healthcare", icon: Stethoscope },
  { name: "Education", icon: GraduationCap },
  { name: "Professional Services", icon: Building2 },
] as const;

const PLATFORM = [
  { title: "Custom modules", body: "Model anything your business needs — add fields, layouts, and pick-lists in minutes.", icon: Layers },
  { title: "Workflow automation", body: "Trigger emails, tasks, and field updates from any record event.", icon: Workflow },
  { title: "Widgets & APIs", body: "REST + webhook surface; embed widgets right inside record pages.", icon: Code2 },
  { title: "Blueprints", body: "Encode multi-stage processes with validations and SLAs.", icon: Target },
  { title: "Validation rules", body: "Catch bad data at the source, before it pollutes reports.", icon: Shield },
  { title: "Sage AI", body: "Built-in forecasting, anomaly detection, and natural-language queries.", icon: Sparkles },
] as const;

const TESTIMONIALS = [
  {
    quote:
      "We went live in six weeks. The team replaced four separate tools with SASHA and our month-end close dropped from nine days to two.",
    name: "Anil Verma",
    role: "CFO, Acme Manufacturing",
  },
  {
    quote:
      "Sage surfaces deals at risk before our reps even notice. Forecast accuracy is up 22 points this quarter.",
    name: "Neha Bhat",
    role: "VP Revenue, Globex",
  },
  {
    quote:
      "Audit trail, role-based access, e-invoicing — every compliance ask we had, SASHA had an answer. No custom work.",
    name: "Sandeep Rao",
    role: "Head of Finance, Initech",
  },
] as const;

const CUSTOMER_LOGOS = ["Acme Corp", "Globex", "Initech", "Stark", "Wayne", "Umbrella", "Lotus", "Saffron"];

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated, authChecked, userRole, refreshSession } = useERPStore();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [themeMounted, setThemeMounted] = useState(false);
  const [activeModule, setActiveModule] = useState<ModuleKey>("financials");
  const [demoOpen, setDemoOpen] = useState(false);
  const [salesOpen, setSalesOpen] = useState(false);

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const focusModule = (key: ModuleKey) => {
    setActiveModule(key);
    setTimeout(() => scrollToId("modules"), 50);
  };

  useEffect(() => setThemeMounted(true), []);
  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const isDark = themeMounted && (resolvedTheme ?? theme) === "dark";
  const portalPath = userRole === "superadmin" ? "/admin" : userRole === "admin" ? "/manager" : userRole === "manager" ? "/user" : "/employee";
  const loggedIn = authChecked && isAuthenticated;

  const active = MODULES.find((m) => m.key === activeModule) ?? MODULES[0];

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <Nav
        isDark={isDark}
        themeMounted={themeMounted}
        toggleTheme={() => setTheme(isDark ? "light" : "dark")}
        loggedIn={loggedIn}
        portalPath={portalPath}
        onPortalClick={() => router.push(portalPath)}
      />

      <Hero onWatchDemo={() => setDemoOpen(true)} />
      <SocialProof />
      <ModuleOverview active={active} activeKey={activeModule} setActive={setActiveModule} />
      <FeatureSpotlight onCTA={() => setSalesOpen(true)} />
      <SageSection onCTA={() => setSalesOpen(true)} />
      <IndustryGrid
        onSelect={(name) => {
          toast.success(`Showing ${name} solution`, {
            description: "Solution overview coming up.",
          });
          scrollToId("cta");
        }}
      />
      <PlatformCapabilities />
      <Implementation />
      <SecurityPrivacy />
      <Testimonials />
      <FinalCTA onTalkToSales={() => setSalesOpen(true)} />
      <Footer
        onModuleLink={(key) => focusModule(key)}
        onSolutionLink={() => scrollToId("industries")}
        onInfoLink={(label) =>
          toast.info(`${label}`, { description: "Page is being prepared. Check back soon." })
        }
      />

      <DemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
      <SalesDialog open={salesOpen} onOpenChange={setSalesOpen} />
    </div>
  );
}

function Nav({
  isDark,
  themeMounted,
  toggleTheme,
  loggedIn,
  portalPath,
  onPortalClick,
}: {
  isDark: boolean;
  themeMounted: boolean;
  toggleTheme: () => void;
  loggedIn: boolean;
  portalPath: string;
  onPortalClick: () => void;
}) {
  const links = [
    { label: "Products", href: "#modules" },
    { label: "Features", href: "#features" },
    { label: "Sage AI", href: "#sage" },
    { label: "Industries", href: "#industries" },
    { label: "Platform", href: "#platform" },
    { label: "Pricing", href: "#cta" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="h-7 w-7 rounded-md bg-brand/15 flex items-center justify-center">
            <span className="text-brand font-mono text-xs font-bold">S</span>
          </div>
          <span className="font-mono text-sm tracking-tight">SASHA ERP</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-1 text-xs">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="px-3 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <button
            onClick={toggleTheme}
            className="h-8 w-8 inline-flex items-center justify-center rounded-md border border-border hover:border-brand hover:text-brand text-foreground/80 transition-colors"
            aria-label="Toggle theme"
          >
            {themeMounted ? (
              isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />
            ) : (
              <span className="h-3.5 w-3.5" suppressHydrationWarning />
            )}
          </button>
          {loggedIn ? (
            <button
              onClick={onPortalClick}
              className="hidden sm:inline-flex h-8 px-3 rounded-md border border-border hover:border-brand hover:text-brand text-xs items-center gap-1.5"
            >
              Go to portal <ArrowRight className="h-3 w-3" />
            </button>
          ) : (
            <Link
              href="/user/login"
              className="hidden sm:inline-flex h-8 px-3 rounded-md border border-border hover:border-brand hover:text-brand text-xs items-center"
            >
              Login
            </Link>
          )}
          <Link
            href={loggedIn ? portalPath : "/user/login"}
            className="h-8 px-3 rounded-md bg-brand text-brand-foreground hover:opacity-90 text-xs inline-flex items-center gap-1.5 font-medium"
          >
            {loggedIn ? "Open Portal" : "Free Trial"} <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero({ onWatchDemo }: { onWatchDemo: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(900px_500px_at_85%_-10%,color-mix(in_oklch,var(--brand)_18%,transparent),transparent_60%),radial-gradient(900px_500px_at_-10%_110%,color-mix(in_oklch,var(--brand)_12%,transparent),transparent_60%)]" />
      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-12 lg:pt-24 lg:pb-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Q2 2026 · Sage 3.0 is live
          </div>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-semibold leading-[1.05] tracking-tight">
            Modern ERP for{" "}
            <span className="text-brand">financials, supply chain</span> and everything in between.
          </h1>
          <p className="mt-5 text-base text-muted-foreground max-w-xl">
            One platform for accounting, inventory, HR, manufacturing, and CRM. Built for growing
            businesses that want enterprise power without enterprise pain.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Link
              href="/user/login"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-brand text-brand-foreground hover:opacity-90 font-medium text-sm"
            >
              Get started free <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={onWatchDemo}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md border border-border hover:border-brand hover:text-brand font-medium text-sm"
            >
              <Play className="h-4 w-4" /> Watch demo
            </button>
          </div>
          <div className="mt-6 flex items-center gap-4 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> 15-day free trial
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> No credit card
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-emerald-500" /> Cancel anytime
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="rounded-2xl border border-border bg-background shadow-2xl overflow-hidden">
            <div className="h-9 border-b border-border bg-muted/40 flex items-center px-3 gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 font-mono text-[10px] text-muted-foreground">
                sasha.app/admin
              </span>
            </div>
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { l: "Revenue", v: "₹48.2L", up: true, d: "+18%" },
                  { l: "Open Deals", v: "42", up: true, d: "+8%" },
                  { l: "Win Rate", v: "34%", up: false, d: "-2%" },
                ].map((k) => (
                  <div key={k.l} className="rounded-lg border border-border p-3">
                    <div className="text-[9px] uppercase tracking-wider text-muted-foreground">
                      {k.l}
                    </div>
                    <div className="text-lg font-semibold mt-1">{k.v}</div>
                    <div className={`text-[9px] mt-0.5 ${k.up ? "text-emerald-500" : "text-red-500"}`}>
                      {k.d}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                  Pipeline
                </div>
                {["Qualification", "Proposal", "Negotiation", "Closed Won"].map((s, i) => (
                  <div key={s} className="flex items-center gap-2 text-[10px] py-1">
                    <div className="w-20 truncate text-muted-foreground">{s}</div>
                    <div className="flex-1 h-4 bg-muted/40 rounded overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${[80, 60, 42, 24][i]}%` }}
                        transition={{ duration: 1.2, delay: 0.3 + i * 0.15 }}
                        className="h-full bg-brand/70"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                  Today
                </div>
                {[
                  { t: "Call · Acme Corp", w: "10:30 AM" },
                  { t: "Demo · Globex Inc", w: "1:00 PM" },
                  { t: "Follow-up · Initech", w: "3:15 PM" },
                ].map((a) => (
                  <div key={a.t} className="flex items-center justify-between text-[10px] py-0.5">
                    <span>{a.t}</span>
                    <span className="text-muted-foreground font-mono">{a.w}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="border-y border-border bg-muted/20 py-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-4">
          Trusted by 12,000+ growing businesses across 60 countries
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 opacity-60">
          {CUSTOMER_LOGOS.map((logo) => (
            <span
              key={logo}
              className="font-mono text-xs tracking-tight text-muted-foreground hover:text-foreground transition-colors"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ModuleOverview({
  active,
  activeKey,
  setActive,
}: {
  active: (typeof MODULES)[number];
  activeKey: ModuleKey;
  setActive: (k: ModuleKey) => void;
}) {
  const Icon = active.icon;
  return (
    <section id="modules" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="One platform"
          title="Every module your business needs"
          subtitle="Tightly integrated, not Frankenstein. Click a module to see what it does."
        />

        <div className="mt-10 flex flex-wrap gap-1.5 justify-center">
          {MODULES.map((m) => {
            const ModIcon = m.icon;
            const isActive = m.key === activeKey;
            return (
              <button
                key={m.key}
                onClick={() => setActive(m.key)}
                className={`inline-flex items-center gap-2 h-9 px-4 rounded-full border text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-brand text-brand-foreground border-brand"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                <ModIcon className="h-3.5 w-3.5" />
                {m.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeKey}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-10 rounded-2xl border border-border bg-background p-6 lg:p-10 grid lg:grid-cols-2 gap-8 items-center"
        >
          <div>
            <div className="h-10 w-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center mb-4">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-2xl font-semibold tracking-tight">{active.headline}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{active.description}</p>
            <ul className="mt-5 grid grid-cols-2 gap-2">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 text-xs">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> {b}
                </li>
              ))}
            </ul>
            <a
              href="#features"
              className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
            >
              Explore {active.label} <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="aspect-[5/4] rounded-xl border border-border bg-muted/20 flex items-center justify-center">
            <Icon className="h-16 w-16 text-brand/40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureSpotlight({ onCTA }: { onCTA: () => void }) {
  return (
    <section id="features" className="py-16 lg:py-24 bg-muted/20 border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Capabilities"
          title="The details that compound into real productivity"
          subtitle="Each one is a feature most teams accept they'll never have. You'll have all of them."
        />
        <div className="mt-12 space-y-16 lg:space-y-24">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            const reverse = i % 2 === 1;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className={`grid lg:grid-cols-2 gap-10 items-center ${reverse ? "lg:[direction:rtl]" : ""}`}
              >
                <div className={reverse ? "lg:[direction:ltr]" : ""}>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-brand mb-2">
                    {f.eyebrow}
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{f.body}</p>
                  <button
                    onClick={onCTA}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
                  >
                    {f.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div
                  className={`aspect-[5/4] rounded-2xl border border-border bg-background shadow-sm flex items-center justify-center ${reverse ? "lg:[direction:ltr]" : ""}`}
                >
                  <Icon className="h-20 w-20 text-brand/40" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SageSection({ onCTA }: { onCTA: () => void }) {
  return (
    <section id="sage" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl border border-border bg-background overflow-hidden grid lg:grid-cols-2">
          <div className="p-8 lg:p-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-brand">
              <Sparkles className="h-3 w-3" /> Sage · AI Assistant
            </div>
            <h3 className="mt-5 text-3xl lg:text-4xl font-semibold tracking-tight">
              Your co-pilot for every record, report, and revenue call.
            </h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Sage learns your data and quietly does the heavy lifting — flagging anomalies, predicting
              demand, summarizing emails, and answering questions in plain English.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {[
                "Demand forecasting that knows seasonality and trends",
                "Anomaly detection across cash flow, inventory, and pipeline",
                "Co-pilot summaries on every record",
                "Natural-language reports — ask, don't build",
              ].map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={onCTA}
              className="mt-7 inline-flex items-center gap-1.5 h-10 px-5 rounded-md bg-brand text-brand-foreground hover:opacity-90 text-sm font-medium"
            >
              Explore Sage <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="bg-gradient-to-br from-brand/10 to-brand/5 p-8 lg:p-12 flex items-center justify-center border-l border-border">
            <div className="w-full max-w-sm space-y-3">
              {[
                { icon: TrendingUp, title: "Forecast", body: "Q3 revenue ↑ 14% — driven by Acme renewal." },
                { icon: Shield, title: "Anomaly", body: "Vendor invoice 38% above usual." },
                { icon: Sparkles, title: "Suggestion", body: "Reach out to 4 stale leads from Q1." },
                { icon: Cpu, title: "Auto-summary", body: "27 emails distilled into 3 action items." },
              ].map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="rounded-lg border border-border bg-background p-3 flex items-start gap-3"
                  >
                    <div className="h-7 w-7 rounded-md bg-brand/10 text-brand flex items-center justify-center shrink-0">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium">{c.title}</div>
                      <div className="text-[11px] text-muted-foreground">{c.body}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustryGrid({ onSelect }: { onSelect: (name: string) => void }) {
  return (
    <section id="industries" className="py-16 lg:py-24 bg-muted/20 border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Built for your industry"
          title="Pre-configured for how you actually work"
          subtitle="Each industry comes with relevant fields, workflows, and reports out of the box."
        />
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            return (
              <button
                key={ind.name}
                onClick={() => onSelect(ind.name)}
                className="group rounded-xl border border-border bg-background p-5 hover:border-brand hover:shadow-sm transition-all flex flex-col items-start gap-3 text-left"
              >
                <div className="h-10 w-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-medium">{ind.name}</div>
                  <div className="text-[11px] text-muted-foreground inline-flex items-center gap-0.5 mt-1 group-hover:text-brand transition-colors">
                    Learn more <ChevronRight className="h-3 w-3" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PlatformCapabilities() {
  return (
    <section id="platform" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Platform"
          title="A no-code platform underneath every feature"
          subtitle="Extend, automate, and integrate without writing a single line — or with code if you want to."
        />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PLATFORM.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-xl border border-border bg-background p-5 hover:border-brand/40 transition-colors"
              >
                <div className="h-9 w-9 rounded-md bg-brand/10 text-brand flex items-center justify-center mb-3">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-sm font-medium">{p.title}</div>
                <div className="text-xs text-muted-foreground mt-1.5">{p.body}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Implementation() {
  const steps = [
    {
      icon: Target,
      title: "Map requirements",
      body: "Our solution architects walk through your processes and configure SASHA to match — not the other way around.",
    },
    {
      icon: Workflow,
      title: "Migrate data",
      body: "Cleansing, mapping, and validation handled by our team. Bring your spreadsheets, CRMs, and legacy ERPs.",
    },
    {
      icon: Zap,
      title: "Go live",
      body: "Phased rollout with hyper-care support. Most customers are live in 4–8 weeks, not 12 months.",
    },
  ];
  return (
    <section className="py-16 lg:py-24 bg-muted/20 border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Implementation & Support"
          title="From kickoff to go-live in weeks"
          subtitle="Backed by a 200-person solutions team across 14 time zones."
        />
        <div className="mt-12 grid md:grid-cols-3 gap-4 relative">
          <div className="hidden md:block absolute top-6 left-[16%] right-[16%] h-px bg-border" />
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="relative bg-background rounded-xl border border-border p-6">
                <div className="absolute -top-3 left-6 inline-flex items-center gap-2 bg-background border border-border rounded-full px-2 py-0.5 text-[10px] font-mono text-muted-foreground">
                  Step {i + 1}
                </div>
                <div className="h-10 w-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center mt-2 mb-3">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-base font-semibold">{s.title}</div>
                <div className="text-xs text-muted-foreground mt-2">{s.body}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SecurityPrivacy() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-brand mb-2">
            Security & Privacy
          </div>
          <h3 className="text-3xl font-semibold tracking-tight">Your data is yours. Period.</h3>
          <p className="mt-3 text-sm text-muted-foreground max-w-lg">
            We don't sell ads. We don't sell data. We don't train models on your business. Encrypted
            at rest and in transit, audited annually, and built to the strictest compliance standards.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["ISO 27001", "SOC 2 Type II", "GDPR", "HIPAA", "PCI DSS"].map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border border-border text-[11px] font-mono text-muted-foreground"
              >
                <Shield className="h-3 w-3 text-emerald-500" /> {b}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Lock, title: "AES-256 encryption", body: "Data encrypted end-to-end, with customer-managed keys." },
            { icon: Globe2, title: "Regional data residency", body: "Choose where your data lives — IN, EU, US, AU." },
            { icon: Shield, title: "Role-based access", body: "Granular controls down to the field level." },
            { icon: Award, title: "No ads, ever", body: "Your data is not a product. We never sell it." },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="rounded-xl border border-border p-4 bg-background">
                <Icon className="h-5 w-5 text-brand mb-2" />
                <div className="text-sm font-medium">{c.title}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{c.body}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-muted/20 border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Customer stories"
          title="Loved by finance, ops, and sales teams"
          subtitle="A few of the kind words from real users."
        />
        <div className="mt-10 grid md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-background p-5 flex flex-col"
            >
              <div className="flex items-center gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <Quote className="h-5 w-5 text-brand/40 mb-2" />
              <p className="text-sm text-foreground/90 flex-1">{t.quote}</p>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-xs font-medium">{t.name}</div>
                <div className="text-[10px] text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ onTalkToSales }: { onTalkToSales: () => void }) {
  return (
    <section id="cta" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-3xl bg-brand text-brand-foreground p-10 lg:p-16 text-center overflow-hidden">
          <div className="pointer-events-none absolute inset-0 opacity-10 [background:radial-gradient(600px_300px_at_50%_0%,white,transparent_70%)]" />
          <h3 className="relative text-3xl lg:text-4xl font-semibold tracking-tight">
            Start your free trial today
          </h3>
          <p className="relative mt-3 text-sm opacity-90 max-w-xl mx-auto">
            15-day free trial. No credit card. Full access to every module, including Sage AI.
          </p>
          <div className="relative mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/user/login"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-background text-foreground hover:opacity-95 font-medium text-sm"
            >
              Get started free <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={onTalkToSales}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md border border-brand-foreground/30 hover:border-brand-foreground/60 font-medium text-sm"
            >
              Talk to sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({
  onModuleLink,
  onSolutionLink,
  onInfoLink,
}: {
  onModuleLink: (key: ModuleKey) => void;
  onSolutionLink: () => void;
  onInfoLink: (label: string) => void;
}) {
  const [email, setEmail] = useState("");
  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email");
      return;
    }
    toast.success("Subscribed", { description: `We'll send updates to ${email}` });
    setEmail("");
  };

  type FooterLink = { label: string; onClick: () => void };
  const cols: { title: string; links: FooterLink[] }[] = [
    {
      title: "Product",
      links: [
        { label: "Financials", onClick: () => onModuleLink("financials") },
        { label: "Inventory", onClick: () => onModuleLink("inventory") },
        { label: "Sales & CRM", onClick: () => onModuleLink("crm") },
        { label: "HR & Payroll", onClick: () => onModuleLink("hr") },
        { label: "Manufacturing", onClick: () => onModuleLink("manufacturing") },
        { label: "Sage AI", onClick: () => document.getElementById("sage")?.scrollIntoView({ behavior: "smooth" }) },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "Manufacturing", onClick: onSolutionLink },
        { label: "Retail", onClick: onSolutionLink },
        { label: "Distribution", onClick: onSolutionLink },
        { label: "Services", onClick: onSolutionLink },
        { label: "Healthcare", onClick: onSolutionLink },
        { label: "Education", onClick: onSolutionLink },
      ],
    },
    {
      title: "Company",
      links: ["About", "Customers", "Careers", "Press", "Contact", "Partners"].map((l) => ({
        label: l,
        onClick: () => onInfoLink(l),
      })),
    },
    {
      title: "Resources",
      links: ["Docs", "API", "Status", "Webinars", "Blog", "Community"].map((l) => ({
        label: l,
        onClick: () => onInfoLink(l),
      })),
    },
  ];
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-6 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-brand/15 flex items-center justify-center">
              <span className="text-brand font-mono text-xs font-bold">S</span>
            </div>
            <span className="font-mono text-sm tracking-tight">SASHA ERP</span>
          </div>
          <p className="mt-3 text-xs text-muted-foreground max-w-xs">
            Modern ERP for growing businesses. Built in India, used in 60 countries.
          </p>
          <form onSubmit={subscribe} className="mt-4 flex gap-2 max-w-xs">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 h-8 px-3 rounded-md bg-muted/40 border border-border focus:border-brand outline-none text-xs"
            />
            <button
              type="submit"
              className="h-8 px-3 rounded-md bg-brand text-brand-foreground text-xs font-medium hover:opacity-90"
            >
              Subscribe
            </button>
          </form>
          <div className="mt-4 flex items-center gap-2">
            {["Asia-Pacific", "EMEA", "Americas"].map((r) => (
              <button
                key={r}
                onClick={() => toast.info(`Region: ${r}`, { description: "Region selector coming soon." })}
                className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground"
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="text-xs font-medium mb-3">{c.title}</div>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.label}>
                  <button
                    onClick={l.onClick}
                    className="text-xs text-muted-foreground hover:text-foreground text-left"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center gap-3 text-[10px] text-muted-foreground font-mono">
          <div>© 2026 SASHA ERP · All rights reserved</div>
          <div className="sm:ml-auto flex items-center gap-4">
            {["Privacy", "Terms", "Cookies", "Security"].map((l) => (
              <button
                key={l}
                onClick={() =>
                  toast.info(`${l} policy`, { description: "Document available on request." })
                }
                className="hover:text-foreground"
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function DemoDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>SASHA ERP · Product demo</DialogTitle>
          <DialogDescription>
            A 90-second walkthrough of the platform — pipeline, financials, and Sage.
          </DialogDescription>
        </DialogHeader>
        <div className="aspect-video rounded-lg border border-border bg-muted/30 flex flex-col items-center justify-center gap-3 text-center px-6">
          <div className="h-12 w-12 rounded-full bg-brand/15 text-brand flex items-center justify-center">
            <Play className="h-5 w-5 ml-0.5" />
          </div>
          <div className="text-sm font-medium">Demo video placeholder</div>
          <div className="text-xs text-muted-foreground max-w-sm">
            Drop your hosted video URL here (Vimeo, YouTube, Cloudflare Stream) and replace this
            block with an iframe.
          </div>
        </div>
        <DialogFooter>
          <button
            onClick={() => onOpenChange(false)}
            className="h-9 px-4 rounded-md border border-border hover:bg-muted text-xs"
          >
            Close
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SalesDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.company.trim()) {
      toast.error("Please fill in name, email, and company");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    toast.success("Got it — our team will reach out within 1 business day", {
      description: `Confirmation sent to ${form.email}`,
    });
    setForm({ name: "", email: "", company: "", message: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Talk to sales</DialogTitle>
          <DialogDescription>
            Tell us about your business and we&apos;ll set up a tailored walkthrough.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <Field label="Name">
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full h-9 px-3 rounded-md border border-border bg-background focus:border-brand outline-none text-sm"
              placeholder="Your full name"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Work email">
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-9 px-3 rounded-md border border-border bg-background focus:border-brand outline-none text-sm"
                placeholder="you@company.com"
              />
            </Field>
            <Field label="Company">
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full h-9 px-3 rounded-md border border-border bg-background focus:border-brand outline-none text-sm"
                placeholder="Acme Corp"
              />
            </Field>
          </div>
          <Field label="What can we help with?">
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-3 py-2 rounded-md border border-border bg-background focus:border-brand outline-none text-sm resize-none"
              placeholder="A line or two about your team size, modules of interest, timeline…"
            />
          </Field>
          <DialogFooter>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-9 px-4 rounded-md border border-border hover:bg-muted text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="h-9 px-4 rounded-md bg-brand text-brand-foreground text-xs font-medium hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">{label}</div>
      {children}
    </label>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="text-[10px] font-mono uppercase tracking-widest text-brand mb-3">{eyebrow}</div>
      <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-3 text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
}
