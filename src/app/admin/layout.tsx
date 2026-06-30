"use client";

import { useEffect, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useERPStore } from "@/lib/erp-store";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthenticated = useERPStore((s) => s.isAuthenticated);
  const authChecked = useERPStore((s) => s.authChecked);
  const refreshSession = useERPStore((s) => s.refreshSession);

  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    if (!isLogin) refreshSession();
  }, [refreshSession, isLogin]);

  useEffect(() => {
    if (isLogin) return;
    if (authChecked && !isAuthenticated) router.replace("/admin/login");
  }, [authChecked, isAuthenticated, router, isLogin]);

  if (isLogin) return <>{children}</>;

  if (!authChecked || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background font-mono text-xs uppercase tracking-widest text-muted-foreground">
        [ authenticating… ]
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Super Admin</h1>
        <p className="text-sm text-muted-foreground">
          Functions will be added soon. Use the Admin portal for now.
        </p>
        <button
          onClick={() => {
            useERPStore.getState().logout();
            router.replace("/admin/login");
          }}
          className="text-sm text-brand hover:underline"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
