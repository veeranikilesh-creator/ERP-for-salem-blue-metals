export default function AdminLoading() {
  return (
    <div className="flex-1 flex flex-col">
      <div className="h-12 border-b border-border bg-background animate-pulse" />
      <div className="h-12 border-b border-border bg-background animate-pulse" />
      <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 bg-muted/20">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-lg border border-border bg-background p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 w-3/4 rounded bg-muted animate-pulse" />
                <div className="h-2.5 w-1/2 rounded bg-muted animate-pulse" />
              </div>
            </div>
            <div className="space-y-1.5 pt-2 border-t border-border">
              <div className="h-2.5 w-full rounded bg-muted animate-pulse" />
              <div className="h-2.5 w-full rounded bg-muted animate-pulse" />
              <div className="h-2.5 w-2/3 rounded bg-muted animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
