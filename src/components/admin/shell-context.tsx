"use client";

import { createContext, useContext, useState, useMemo, useCallback, ReactNode } from "react";

type ContextRecord = {
  title: string;
  subtitle?: string;
  fields?: { label: string; value: string }[];
} | null;

type ShellCtx = {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  rightPanelOpen: boolean;
  openRightPanel: (record: ContextRecord) => void;
  closeRightPanel: () => void;
  contextRecord: ContextRecord;
  ziaOpen: boolean;
  toggleZia: () => void;
};

const ShellContext = createContext<ShellCtx | null>(null);

export function ShellProvider({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [contextRecord, setContextRecord] = useState<ContextRecord>(null);
  const [ziaOpen, setZiaOpen] = useState(false);

  const toggleSidebar = useCallback(() => setSidebarCollapsed((v) => !v), []);
  const openRightPanel = useCallback((r: ContextRecord) => {
    setContextRecord(r);
    setRightPanelOpen(true);
    setZiaOpen(false);
  }, []);
  const closeRightPanel = useCallback(() => setRightPanelOpen(false), []);
  const toggleZia = useCallback(() => {
    setZiaOpen((v) => !v);
    setRightPanelOpen(false);
  }, []);

  const value = useMemo<ShellCtx>(
    () => ({
      sidebarCollapsed,
      toggleSidebar,
      rightPanelOpen,
      openRightPanel,
      closeRightPanel,
      contextRecord,
      ziaOpen,
      toggleZia,
    }),
    [
      sidebarCollapsed,
      toggleSidebar,
      rightPanelOpen,
      openRightPanel,
      closeRightPanel,
      contextRecord,
      ziaOpen,
      toggleZia,
    ],
  );

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>;
}

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used inside ShellProvider");
  return ctx;
}
