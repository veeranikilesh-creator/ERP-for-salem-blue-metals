"use client";

import { useEffect, useState } from "react";
import { Settings as SettingsIcon, User, KeyRound, Bell, Palette, Building2, Save, Loader2, Upload, Trash2 } from "lucide-react";
import { useTheme } from "next-themes";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { useERPStore } from "@/lib/erp-store";

type Prefs = {
  emailDigests: boolean;
  notifyOnMention: boolean;
  notifyOnApproval: boolean;
  timeFormat: "12h" | "24h";
  weekStart: "Sun" | "Mon";
  defaultCurrency: "INR" | "USD" | "EUR";
  companyName: string;
  autoApproveDays: number;
};

const PREFS_KEY = "sasha-prefs-v1";

const defaultPrefs: Prefs = {
  emailDigests: true,
  notifyOnMention: true,
  notifyOnApproval: true,
  timeFormat: "12h",
  weekStart: "Mon",
  defaultCurrency: "INR",
  companyName: "Sasha Infinity Pvt. Ltd.",
  autoApproveDays: 1,
};

function loadPrefs(): Prefs {
  if (typeof window === "undefined") return defaultPrefs;
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return defaultPrefs;
    return { ...defaultPrefs, ...JSON.parse(raw) };
  } catch {
    return defaultPrefs;
  }
}

function savePrefs(p: Prefs) {
  if (typeof window === "undefined") return;
  localStorage.setItem(PREFS_KEY, JSON.stringify(p));
}

function Section({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <Card className="glass-card !bg-transparent rounded-2xl">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center">
            <Icon className="h-5 w-5 text-brand" />
          </div>
          <div>
            <h3 className="text-base font-semibold">{title}</h3>
            <p className="text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
        {children}
      </CardContent>
    </Card>
  );
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border/60 last:border-b-0">
      <div>
        <p className="text-sm font-medium">{label}</p>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

export function SettingsScreen() {
  const { currentUser, userRole, updateCurrentUser } = useERPStore();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const isDark = (resolvedTheme ?? theme) === "dark";

  const [name, setName] = useState(currentUser?.name ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [savingPwd, setSavingPwd] = useState(false);

  const [prefs, setPrefs] = useState<Prefs>(defaultPrefs);
  useEffect(() => setPrefs(loadPrefs()), []);
  const setPref = <K extends keyof Prefs>(key: K, value: Prefs[K]) => {
    setPrefs((p) => {
      const next = { ...p, [key]: value };
      savePrefs(next);
      return next;
    });
  };

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
    }
  }, [currentUser]);

  const saveAvatar = async (avatarUrl: string | null) => {
    setUploadingAvatar(true);
    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarUrl }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Avatar update failed");
        return;
      }
      updateCurrentUser(data.user);
      toast.success(avatarUrl ? "Profile picture updated" : "Profile picture removed");
    } catch {
      toast.error("Network error");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleAvatarFile = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (file.size > 1_400_000) {
      toast.error("Image must be under ~1.4 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => saveAvatar(typeof reader.result === "string" ? reader.result : null);
    reader.onerror = () => toast.error("Failed to read file");
    reader.readAsDataURL(file);
  };

  const handleProfileSave = async () => {
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    setSavingProfile(true);
    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Update failed");
      } else {
        updateCurrentUser(data.user);
        toast.success("Profile updated");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordChange = async () => {
    if (newPwd !== confirmPwd) {
      toast.error("New password and confirmation don't match");
      return;
    }
    if (newPwd.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }
    setSavingPwd(true);
    try {
      const res = await fetch("/api/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Password change failed");
      } else {
        toast.success("Password changed");
        setCurrentPwd("");
        setNewPwd("");
        setConfirmPwd("");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center">
          <SettingsIcon className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your profile, security and workspace preferences.
          </p>
        </div>
      </div>

      <Section
        title="Profile"
        description="Your name, email and profile picture shown across the workspace."
        icon={User}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-brand-soft border border-brand overflow-hidden flex items-center justify-center text-base font-bold text-brand">
              {currentUser?.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={currentUser.avatarUrl} alt={currentUser.name} className="h-full w-full object-cover" />
              ) : (
                currentUser?.initials ?? "?"
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="avatar-input"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border hover:border-brand hover:text-brand text-xs font-semibold cursor-pointer transition-colors ${uploadingAvatar ? "opacity-60 pointer-events-none" : ""}`}
              >
                {uploadingAvatar ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                Upload picture
              </label>
              <input
                id="avatar-input"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0] ?? null;
                  handleAvatarFile(f);
                  e.target.value = "";
                }}
              />
              {currentUser?.avatarUrl && (
                <button
                  type="button"
                  onClick={() => saveAvatar(null)}
                  disabled={uploadingAvatar}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-600 self-start"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              )}
              <p className="text-[11px] text-muted-foreground">JPG, PNG or GIF. Up to 1.4 MB.</p>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Name
            </label>
            <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" />
          </div>
          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Email
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Username
              </label>
              <Input value={currentUser?.username ?? ""} disabled className="mt-1.5" />
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Role
              </label>
              <Input value={userRole} disabled className="mt-1.5 capitalize" />
            </div>
          </div>
          <Button
            onClick={handleProfileSave}
            disabled={savingProfile}
            className="mt-2 bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
          >
            {savingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Profile
          </Button>
        </div>
      </Section>

      <Section
        title="Security"
        description="Change your password."
        icon={KeyRound}
      >
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Current Password
            </label>
            <Input
              type="password"
              autoComplete="current-password"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                New Password
              </label>
              <Input
                type="password"
                autoComplete="new-password"
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Confirm New
              </label>
              <Input
                type="password"
                autoComplete="new-password"
                value={confirmPwd}
                onChange={(e) => setConfirmPwd(e.target.value)}
                className="mt-1.5"
              />
            </div>
          </div>
          <Button
            onClick={handlePasswordChange}
            disabled={savingPwd || !currentPwd || !newPwd}
            className="mt-2 bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
          >
            {savingPwd ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
            Change Password
          </Button>
        </div>
      </Section>

      <Section
        title="Appearance"
        description="Theme and visual density."
        icon={Palette}
      >
        <Row label="Theme" hint="Dark and light surfaces across the workspace.">
          <div className="flex items-center gap-2 text-xs">
            <span className={!isDark ? "text-brand font-semibold" : "text-muted-foreground"}>Light</span>
            <Switch checked={isDark} onCheckedChange={(v) => setTheme(v ? "dark" : "light")} />
            <span className={isDark ? "text-brand font-semibold" : "text-muted-foreground"}>Dark</span>
          </div>
        </Row>
        <Row label="Time format" hint="How times appear across lists.">
          <select
            value={prefs.timeFormat}
            onChange={(e) => setPref("timeFormat", e.target.value as Prefs["timeFormat"])}
            className="rounded-md bg-background border border-border px-2 py-1.5 text-xs"
          >
            <option value="12h">12-hour</option>
            <option value="24h">24-hour</option>
          </select>
        </Row>
        <Row label="Week starts on" hint="Calendar week starts on this day.">
          <select
            value={prefs.weekStart}
            onChange={(e) => setPref("weekStart", e.target.value as Prefs["weekStart"])}
            className="rounded-md bg-background border border-border px-2 py-1.5 text-xs"
          >
            <option value="Mon">Monday</option>
            <option value="Sun">Sunday</option>
          </select>
        </Row>
      </Section>

      <Section
        title="Notifications"
        description="Email digests and push alerts."
        icon={Bell}
      >
        <Row label="Daily email digest" hint="Daily summary delivered at 8 AM.">
          <Switch
            checked={prefs.emailDigests}
            onCheckedChange={(v) => setPref("emailDigests", v)}
          />
        </Row>
        <Row label="Notify on mention" hint="Get pinged when someone @mentions you.">
          <Switch
            checked={prefs.notifyOnMention}
            onCheckedChange={(v) => setPref("notifyOnMention", v)}
          />
        </Row>
        <Row
          label={userRole === "admin" ? "Notify on approval requests" : "Notify on approval activity"}
          hint={
            userRole === "admin"
              ? "Pings when something needs your sign-off."
              : "Updates when your requests are decided."
          }
        >
          <Switch
            checked={prefs.notifyOnApproval}
            onCheckedChange={(v) => setPref("notifyOnApproval", v)}
          />
        </Row>
      </Section>

      {userRole === "admin" && (
        <Section
          title="Company"
          description="Company-level defaults applied across the workspace."
          icon={Building2}
        >
          <Row label="Company name">
            <Input
              value={prefs.companyName}
              onChange={(e) => setPref("companyName", e.target.value)}
              className="w-72"
            />
          </Row>
          <Row label="Default currency">
            <select
              value={prefs.defaultCurrency}
              onChange={(e) => setPref("defaultCurrency", e.target.value as Prefs["defaultCurrency"])}
              className="rounded-md bg-background border border-border px-2 py-1.5 text-xs"
            >
              <option value="INR">INR — Indian Rupee (₹)</option>
              <option value="USD">USD — US Dollar ($)</option>
              <option value="EUR">EUR — Euro (€)</option>
            </select>
          </Row>
        </Section>
      )}

      {userRole === "manager" && (
        <Section
          title="Team automation"
          description="Defaults that speed up day-to-day approvals."
          icon={Building2}
        >
          <Row
            label="Auto-approve leave under (days)"
            hint="Casual/Sick requests at or below this duration are approved automatically."
          >
            <Input
              type="number"
              min={0}
              max={5}
              value={prefs.autoApproveDays}
              onChange={(e) => setPref("autoApproveDays", Number(e.target.value))}
              className="w-24"
            />
          </Row>
        </Section>
      )}
    </div>
  );
}
