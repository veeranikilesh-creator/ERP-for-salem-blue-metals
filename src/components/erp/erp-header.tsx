"use client";

import { Bell, Moon, Search, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useERPStore } from "@/lib/erp-store";
import { getAccent } from "@/lib/portal-theme";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useState } from "react";

const adminBreadcrumbs: Record<string, { module: string; page: string }> = {
  dashboard: { module: "Home", page: "Dashboard" },
  invoices: { module: "Finance", page: "Invoice List" },
  employees: { module: "HR", page: "Employee Directory" },
  inventory: { module: "Inventory", page: "Stock Overview" },
  "purchase-order": { module: "Procurement", page: "Purchase Order" },
};

const userBreadcrumbs: Record<string, { module: string; page: string }> = {
  "user-dashboard": { module: "Home", page: "My Dashboard" },
  "my-tasks": { module: "Workspace", page: "My Tasks" },
  "my-leaves": { module: "HR", page: "My Leaves" },
  "my-payslips": { module: "Finance", page: "My Payslips" },
  "team-chat": { module: "Communication", page: "Team Chat" },
};

const managerBreadcrumbs: Record<string, { module: string; page: string }> = {
  "manager-dashboard": { module: "Home", page: "Team Dashboard" },
  "team-overview": { module: "Team", page: "Overview" },
  "team-tasks": { module: "Team", page: "Tasks" },
  "leave-approvals": { module: "HR", page: "Leave Approvals" },
  "my-payslips": { module: "Finance", page: "My Payslips" },
  "team-chat": { module: "Communication", page: "Team Chat" },
};

export function ERPHeader() {
  const { activeScreen, activeModule, userRole, currentUser, logout } = useERPStore();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  const displayName = currentUser?.name ?? "Guest";
  const displayInitials = currentUser?.initials ?? "G";
  const accent = getAccent(userRole);

  const handleSignOut = async () => {
    const wasAdmin = userRole === "admin";
    await logout();
    router.replace(wasAdmin ? "/admin/login" : "/login");
  };

  const crumbsMap =
    userRole === "admin"
      ? adminBreadcrumbs
      : userRole === "manager"
        ? managerBreadcrumbs
        : userBreadcrumbs;
  const crumbs = crumbsMap[activeScreen] || {
    module: "Home",
    page: activeModule,
  };

  return (
    <header className="h-16 border-b border-zinc-800/60 bg-zinc-950/40 backdrop-blur-md shrink-0 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {/* Breadcrumbs */}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#" className="text-muted-foreground text-sm">
                {crumbs.module}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-sm font-medium">
                {crumbs.page}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <div className="flex items-center gap-2">
              <Input
                autoFocus
                placeholder="Search anything..."
                className="w-64 h-9 text-sm"
                onBlur={() => setSearchOpen(false)}
              />
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                onClick={() => setSearchOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-foreground"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="h-4 w-4" />
              <span className="text-sm hidden sm:inline">Search</span>
              <kbd className="pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                ⌘K
              </kbd>
            </Button>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 text-muted-foreground hover:text-foreground"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="relative h-9 w-9 text-muted-foreground hover:text-foreground"
            >
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center text-[9px] bg-[#2563EB] text-white border-0">
                {userRole === "admin" ? "3" : "5"}
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifications</span>
              <Badge variant="secondary" className="text-[10px]">
                {userRole === "admin" ? "3 new" : "5 new"}
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {userRole === "admin" ? (
              <>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <span className="text-sm font-medium">Invoice #INV-2025-010 is overdue</span>
                  <span className="text-xs text-muted-foreground">2 hours ago</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <span className="text-sm font-medium">Low stock alert: LED Display Module</span>
                  <span className="text-xs text-muted-foreground">5 hours ago</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <span className="text-sm font-medium">New purchase order approved</span>
                  <span className="text-xs text-muted-foreground">1 day ago</span>
                </DropdownMenuItem>
              </>
            ) : (
              <>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <span className="text-sm font-medium">Your leave request has been approved</span>
                  <span className="text-xs text-muted-foreground">30 min ago</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <span className="text-sm font-medium">New task assigned: Review Q2 budget</span>
                  <span className="text-xs text-muted-foreground">2 hours ago</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <span className="text-sm font-medium">Payslip for May is now available</span>
                  <span className="text-xs text-muted-foreground">1 day ago</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <span className="text-sm font-medium">Team meeting reminder: Sprint Planning</span>
                  <span className="text-xs text-muted-foreground">1 day ago</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                  <span className="text-sm font-medium">Company Town Hall on June 20</span>
                  <span className="text-xs text-muted-foreground">2 days ago</span>
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User Avatar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-9 gap-2 px-2 hover:bg-accent"
            >
              <Avatar className="h-7 w-7">
                <AvatarImage src="" />
                <AvatarFallback className={`bg-zinc-900 ${accent.text} text-[10px] font-mono border ${accent.border}`}>
                  {displayInitials}
                </AvatarFallback>
              </Avatar>
              {userRole === "admin" && currentUser?.email ? (
                <span className={accent.badge}>{currentUser.email}</span>
              ) : (
                <span className="text-sm font-medium hidden sm:inline text-zinc-200">
                  {displayName}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>
              <div className="flex flex-col font-mono">
                <span className="text-zinc-100 text-sm">{displayName}</span>
                {currentUser?.email && (
                  <span className="text-[10px] text-zinc-500">{currentUser.email}</span>
                )}
                <span className={`text-[10px] uppercase tracking-widest mt-1 ${accent.text}`}>
                  {accent.label}
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Preferences</DropdownMenuItem>
            {userRole === "admin" && <DropdownMenuItem>API Keys</DropdownMenuItem>}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleSignOut}
              className="text-rose-400 focus:text-rose-300 focus:bg-rose-950/40 font-mono uppercase tracking-widest text-xs"
            >
              [ Sign out ]
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
