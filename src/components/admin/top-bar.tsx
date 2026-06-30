"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Search, Sparkles, Menu, LogOut, X } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { useShell } from "./shell-context";
import { useERPStore } from "@/lib/erp-store";
import { useAdminStore, MODULE_LABELS, ModuleKey } from "@/lib/admin-store";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

export function TopBar() {
  const { toggleSidebar, toggleZia, openRightPanel } = useShell();
  const router = useRouter();
  const user = useERPStore((s) => s.currentUser);
  const storeLogout = useERPStore((s) => s.logout);

  const notifications = useAdminStore((s) => s.notifications);
  const markAllRead = useAdminStore((s) => s.markAllRead);
  const markNoticeRead = useAdminStore((s) => s.markNoticeRead);

  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 180);
    return () => clearTimeout(t);
  }, [query]);

  const logout = async () => {
    await storeLogout();
    router.replace("/login");
  };

  const results = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    if (!q) return [];
    const data = useAdminStore.getState().data;
    type Hit = { module: ModuleKey; label: string; path: string; row: Record<string, unknown> };
    const hits: Hit[] = [];
    (Object.keys(data) as ModuleKey[]).forEach((mod) => {
      if (hits.length >= 12) return;
      const rows = data[mod];
      for (const r of rows) {
        const match = Object.values(r as Record<string, unknown>).some((v) =>
          String(v ?? "").toLowerCase().includes(q),
        );
        if (match) hits.push({ module: mod, label: MODULE_LABELS[mod].label, path: MODULE_LABELS[mod].path, row: r as Record<string, unknown> });
        if (hits.length >= 12) break;
      }
    });
    return hits;
  }, [debounced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        document.getElementById("global-search")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="h-12 border-b border-border bg-background flex items-center px-3 gap-3 shrink-0 z-30">
      <button
        onClick={toggleSidebar}
        className="p-1.5 rounded hover:bg-muted text-muted-foreground"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-4 w-4" />
      </button>

      <Link href="/" className="flex items-center gap-2 pr-2 border-r border-border">
        <div className="h-6 w-6 rounded bg-brand/15 flex items-center justify-center">
          <span className="text-brand font-mono text-[10px] font-bold">S</span>
        </div>
        <span className="font-mono text-sm tracking-tight hidden md:inline">SASHA CRM</span>
      </Link>

      <div className="flex-1 max-w-md mx-auto hidden md:block relative">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            id="global-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(!!e.target.value);
            }}
            onFocus={() => setSearchOpen(!!query)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
            placeholder="Search records, modules, anything…"
            className="w-full h-8 pl-8 pr-12 rounded-md bg-muted/40 border border-transparent focus:border-brand focus:bg-background outline-none text-xs"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono px-1 py-0.5 rounded bg-background border border-border text-muted-foreground">
            ⌘K
          </kbd>
        </div>
        {searchOpen && results.length > 0 && (
          <div className="absolute top-full mt-1 left-0 right-0 rounded-md border border-border bg-background shadow-lg max-h-80 overflow-y-auto z-50">
            {results.map((h, i) => {
              const title = String((h.row.name ?? h.row.title ?? h.row.subject ?? h.row.number ?? h.row.id) ?? "");
              const sub = String((h.row.email ?? h.row.account ?? h.row.customer ?? h.row.company ?? "") ?? "");
              return (
                <button
                  key={`${h.module}-${i}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    router.push(h.path);
                    openRightPanel({
                      title,
                      subtitle: `${h.label}${sub ? ` · ${sub}` : ""}`,
                      fields: Object.entries(h.row).slice(0, 6).map(([k, v]) => ({ label: k, value: String(v ?? "") })),
                    });
                    setSearchOpen(false);
                    setQuery("");
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-muted/50 border-b border-border last:border-0 flex items-center gap-3"
                >
                  <span className="text-[9px] font-mono uppercase tracking-wider text-brand bg-brand/10 px-1.5 py-0.5 rounded shrink-0">
                    {h.label}
                  </span>
                  <span className="text-xs truncate flex-1">{title}</span>
                  {sub && <span className="text-[10px] text-muted-foreground truncate hidden sm:inline">{sub}</span>}
                </button>
              );
            })}
          </div>
        )}
        {searchOpen && query && results.length === 0 && (
          <div className="absolute top-full mt-1 left-0 right-0 rounded-md border border-border bg-background shadow-lg p-4 text-xs text-muted-foreground text-center">
            No matches for &quot;{query}&quot;
          </div>
        )}
      </div>

      <div className="ml-auto flex items-center gap-1">
        <button
          onClick={toggleZia}
          className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-brand"
          aria-label="Open Sage AI"
          title="Sage — AI assistant"
        >
          <Sparkles className="h-4 w-4" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="p-1.5 rounded hover:bg-muted text-muted-foreground relative"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute top-0.5 right-0.5 h-3.5 min-w-3.5 px-1 rounded-full bg-red-500 text-[8px] text-white font-mono flex items-center justify-center">
                  {unread}
                </span>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 max-h-96 overflow-y-auto">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              {unread > 0 && (
                <button onClick={markAllRead} className="text-[10px] text-brand hover:underline font-normal">
                  Mark all read
                </button>
              )}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.length === 0 ? (
              <div className="px-3 py-6 text-center text-xs text-muted-foreground">No notifications</div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNoticeRead(n.id)}
                  className={`px-3 py-2 hover:bg-muted/40 cursor-pointer border-b border-border last:border-0 ${!n.read ? "bg-brand/5" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-brand mt-1.5 shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium truncate">{n.title}</div>
                      <div className="text-[10px] text-muted-foreground truncate">{n.body}</div>
                      <div className="text-[9px] text-muted-foreground/70 font-mono mt-0.5">
                        {timeAgo(n.ts)}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 h-7 w-7 rounded-full bg-brand/15 text-brand text-[11px] font-mono flex items-center justify-center hover:ring-2 hover:ring-brand/30">
              {(user?.name ?? "A").slice(0, 1).toUpperCase()}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="text-xs">{user?.name ?? "Admin"}</div>
              <div className="text-[10px] font-normal text-muted-foreground">{user?.email}</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/admin/settings")}>
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/admin/users")}>
              Users & Roles
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/admin/audit-log")}>
              Audit log
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="text-red-500">
              <LogOut className="h-3.5 w-3.5 mr-2" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

function timeAgo(ts: number): string {
  const sec = Math.floor((Date.now() - ts) / 1000);
  if (sec < 60) return `${sec}s ago`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  return `${Math.floor(hr / 24)}d ago`;
}
