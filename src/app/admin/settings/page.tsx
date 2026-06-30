"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  Settings,
  Database,
  Palette,
  Bell,
  Shield,
  Globe2,
  RefreshCw,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import { useAdminStore } from "@/lib/admin-store";
import { useERPStore } from "@/lib/erp-store";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const user = useERPStore((s) => s.currentUser);
  const data = useAdminStore((s) => s.data);
  const resetAll = useAdminStore((s) => s.resetAll);

  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [weekly, setWeekly] = useState(true);
  const [region, setRegion] = useState("Asia-Pacific");
  const [currency, setCurrency] = useState("INR (₹)");
  const [dateFmt, setDateFmt] = useState("DD-MM-YYYY");
  const [orgName, setOrgName] = useState("SASHA ERP Demo Org");

  const totalRecords = Object.values(data).reduce((a, b) => a + b.length, 0);

  const onResetAll = () => {
    if (!confirm("Reset every module to its demo seed? This wipes any records you created.")) return;
    resetAll();
    toast.success("All modules reset to demo data");
  };

  const save = (section: string) => {
    toast.success(`${section} saved`, { description: "Changes applied to your workspace." });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-muted/20">
      <div className="px-6 py-5 space-y-5 max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-medium">Settings</h1>
            <p className="text-xs text-muted-foreground">Workspace configuration and preferences</p>
          </div>
        </div>

        <Section title="Organization" icon={Globe2} onSave={() => save("Organization")}>
          <Field label="Organization name">
            <input
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm focus:border-brand outline-none"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Region">
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm"
              >
                <option>Asia-Pacific</option>
                <option>EMEA</option>
                <option>Americas</option>
              </select>
            </Field>
            <Field label="Currency">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm"
              >
                <option>INR (₹)</option>
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
              </select>
            </Field>
            <Field label="Date format">
              <select
                value={dateFmt}
                onChange={(e) => setDateFmt(e.target.value)}
                className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm"
              >
                <option>DD-MM-YYYY</option>
                <option>MM-DD-YYYY</option>
                <option>YYYY-MM-DD</option>
              </select>
            </Field>
            <Field label="Signed in as">
              <input
                value={user?.email ?? "—"}
                disabled
                className="w-full h-9 px-3 rounded-md border border-border bg-muted/40 text-sm font-mono"
              />
            </Field>
          </div>
        </Section>

        <Section title="Appearance" icon={Palette} onSave={() => save("Appearance")}>
          <Field label="Theme">
            <div className="flex gap-2">
              {[
                { v: "light", label: "Light", icon: Sun },
                { v: "dark", label: "Dark", icon: Moon },
                { v: "system", label: "System", icon: Monitor },
              ].map((t) => {
                const Icon = t.icon;
                const active = theme === t.v;
                return (
                  <button
                    key={t.v}
                    onClick={() => setTheme(t.v)}
                    className={`h-9 px-3 rounded-md border text-xs inline-flex items-center gap-2 ${
                      active
                        ? "border-brand bg-brand/10 text-brand"
                        : "border-border hover:bg-muted"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </Field>
        </Section>

        <Section title="Notifications" icon={Bell} onSave={() => save("Notifications")}>
          <Toggle label="Email notifications" hint="Get an email for important workspace events." value={emailNotif} onChange={setEmailNotif} />
          <Toggle label="Push notifications" hint="Browser push for high-priority alerts." value={pushNotif} onChange={setPushNotif} />
          <Toggle label="Weekly digest" hint="A Monday morning summary of the week." value={weekly} onChange={setWeekly} />
        </Section>

        <Section title="Security" icon={Shield} onSave={() => save("Security")}>
          <Toggle label="Require strong passwords" hint="12+ chars with mixed case, numbers, symbols." value={true} onChange={() => {}} />
          <Toggle label="Session timeout (30 min)" hint="Sign out users after inactivity." value={true} onChange={() => {}} />
          <Toggle label="Two-factor authentication" hint="Require TOTP for all members." value={false} onChange={() => toast.info("2FA setup", { description: "Scan a QR code in your authenticator app." })} />
        </Section>

        <Section title="Data" icon={Database}>
          <div className="rounded-md border border-border bg-muted/30 p-3 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span>Total records across modules</span>
              <span className="font-mono">{totalRecords.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Storage</span>
              <span className="font-mono">localStorage (demo)</span>
            </div>
          </div>
          <button
            onClick={onResetAll}
            className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-red-500/40 text-red-500 hover:bg-red-500/10 text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reset all demo data
          </button>
        </Section>
      </div>
    </div>
  );
}

function Section({
  title,
  icon: Icon,
  onSave,
  children,
}: {
  title: string;
  icon: typeof Settings;
  onSave?: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border bg-background">
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <Icon className="h-4 w-4 text-brand" />
        <h3 className="text-sm font-medium flex-1">{title}</h3>
        {onSave && (
          <button
            onClick={onSave}
            className="h-7 px-3 rounded-md bg-brand text-brand-foreground hover:opacity-90 text-[11px] font-medium"
          >
            Save
          </button>
        )}
      </div>
      <div className="p-4 space-y-3">{children}</div>
    </section>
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

function Toggle({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-1">
      <div>
        <div className="text-sm">{label}</div>
        {hint && <div className="text-[11px] text-muted-foreground">{hint}</div>}
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative h-5 w-9 rounded-full transition-colors ${value ? "bg-brand" : "bg-muted"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-background transition-transform ${
            value ? "translate-x-4" : ""
          }`}
        />
      </button>
    </div>
  );
}
