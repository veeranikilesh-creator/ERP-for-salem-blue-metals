"use client";

import { Wifi, Keyboard, HelpCircle } from "lucide-react";

export function StatusBar() {
  return (
    <footer className="h-6 border-t border-border bg-muted/30 flex items-center px-3 text-[10px] text-muted-foreground font-mono shrink-0">
      <div className="flex items-center gap-1.5">
        <Wifi className="h-3 w-3 text-emerald-500" />
        <span>Connected</span>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <Keyboard className="h-3 w-3" />
          <span>
            <kbd className="px-1 py-0.5 rounded bg-background border border-border">⌘K</kbd> search ·{" "}
            <kbd className="px-1 py-0.5 rounded bg-background border border-border">N</kbd> new
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <HelpCircle className="h-3 w-3" />
          <span>Help</span>
        </div>
      </div>
    </footer>
  );
}
