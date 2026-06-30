"use client";

import { ReactNode, useState, useMemo, useRef, useCallback, memo, FormEvent } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ChevronRight,
  Plus,
  Upload,
  Download,
  Filter,
  Search,
  LayoutGrid,
  List,
  LayoutPanelLeft,
  Sparkles,
  Grid3x3,
  Trash2,
  Mail,
  X,
  RotateCcw,
} from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useShell } from "./shell-context";
import {
  useAdminStore,
  newId,
  downloadCSV,
  parseCSV,
  ModuleKey,
  Row,
} from "@/lib/admin-store";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

type ViewMode = "list" | "cards" | "kanban" | "canvas";

export type Column<T> = {
  key: keyof T & string;
  label: string;
  render?: (row: T) => ReactNode;
  width?: string;
};

export type CreateField = {
  key: string;
  label: string;
  type?: "text" | "email" | "number" | "select" | "date" | "textarea";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  default?: string;
};

interface ModulePageProps<T extends Row> {
  module: string;
  moduleKey?: ModuleKey;
  icon: LucideIcon;
  description?: string;
  rows?: T[];
  columns?: Column<T>[];
  kanbanField?: keyof T & string;
  createFields?: CreateField[];
  idPrefix?: string;
  toRecord?: (row: T) => {
    title: string;
    subtitle?: string;
    fields?: { label: string; value: string }[];
  };
  children?: ReactNode;
}

export function ModulePage<T extends Row>({
  module,
  moduleKey,
  icon: Icon,
  description,
  rows: rowsProp,
  columns,
  kanbanField,
  createFields,
  idPrefix,
  toRecord,
  children,
}: ModulePageProps<T>) {
  const [view, setView] = useState<ViewMode>("cards");
  const [query, setQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterField, setFilterField] = useState<string>("");
  const [filterValue, setFilterValue] = useState<string>("");
  const fileRef = useRef<HTMLInputElement>(null);

  const storeRows = useAdminStore((s) => (moduleKey ? s.data[moduleKey] : undefined));
  const createRecord = useAdminStore((s) => s.createRecord);
  const deleteRecords = useAdminStore((s) => s.deleteRecords);
  const importRecords = useAdminStore((s) => s.importRecords);
  const resetModule = useAdminStore((s) => s.resetModule);
  const pushNotice = useAdminStore((s) => s.pushNotice);

  const rows = (moduleKey ? (storeRows as unknown as T[]) : rowsProp) ?? [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = rows;
    if (q) {
      list = list.filter((r) =>
        Object.values(r as Record<string, unknown>).some((v) =>
          String(v ?? "").toLowerCase().includes(q),
        ),
      );
    }
    if (filterField && filterValue) {
      list = list.filter((r) =>
        String((r as Record<string, unknown>)[filterField] ?? "")
          .toLowerCase()
          .includes(filterValue.toLowerCase()),
      );
    }
    return list;
  }, [rows, query, filterField, filterValue]);

  const onCreate = useCallback(
    (record: Row) => {
      if (!moduleKey) return;
      const id = newId(idPrefix ?? module.slice(0, 2).toUpperCase());
      createRecord(moduleKey, { id, ...record });
      pushNotice(`New ${module.toLowerCase().replace(/s$/, "")} created`, String(record.name ?? record.title ?? id));
      toast.success(`${module}: record created`, { description: String(record.name ?? record.title ?? id) });
      setCreateOpen(false);
    },
    [moduleKey, idPrefix, module, createRecord, pushNotice],
  );

  const onDelete = useCallback(
    (ids: (string | number)[]) => {
      if (!moduleKey) {
        toast.error("Delete unavailable", { description: "This module is read-only." });
        return;
      }
      deleteRecords(moduleKey, ids);
      toast.success(`Deleted ${ids.length} record${ids.length > 1 ? "s" : ""}`);
    },
    [moduleKey, deleteRecords],
  );

  const onExport = () => {
    downloadCSV(`${module.toLowerCase().replace(/\s+/g, "-")}.csv`, filtered);
    toast.success("Export ready", { description: `${filtered.length} rows downloaded` });
  };

  const onImportClick = () => fileRef.current?.click();
  const onImportChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !moduleKey) return;
    const text = await file.text();
    const parsed = parseCSV(text);
    if (parsed.length === 0) {
      toast.error("Could not parse CSV — make sure the first row is the header.");
      return;
    }
    importRecords(moduleKey, parsed);
    toast.success(`Imported ${parsed.length} rows`);
    e.target.value = "";
  };

  const onReset = () => {
    if (!moduleKey) return;
    resetModule(moduleKey);
    toast.success(`${module} reset to demo data`);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="border-b border-border bg-background px-4 py-2.5 flex items-center gap-3">
        <nav className="flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
          <Link href="/admin" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{module}</span>
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Action
            icon={Plus}
            label="New"
            primary
            disabled={!createFields || !moduleKey}
            onClick={() => setCreateOpen(true)}
          />
          <Action icon={Upload} label="Import" onClick={onImportClick} disabled={!moduleKey} />
          <Action icon={Download} label="Export" onClick={onExport} />
          <Action icon={Filter} label="Filter" onClick={() => setFilterOpen(true)} />
          {moduleKey && (
            <Action icon={RotateCcw} label="Reset" onClick={onReset} />
          )}
          <input
            ref={fileRef}
            type="file"
            accept=".csv"
            onChange={onImportChange}
            className="hidden"
          />
        </div>
      </div>

      <div className="border-b border-border bg-background px-4 py-2 flex items-center gap-2">
        <div className="flex items-center gap-2 mr-2">
          <div className="h-7 w-7 rounded-md bg-brand/10 text-brand flex items-center justify-center">
            <Icon className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-medium leading-tight">{module}</div>
            {description && (
              <div className="text-[10px] text-muted-foreground leading-tight">{description}</div>
            )}
          </div>
        </div>

        <div className="flex-1 max-w-xs ml-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${module.toLowerCase()}…`}
              className="w-full h-7 pl-7 pr-2 rounded-md bg-muted/40 border border-transparent focus:border-brand focus:bg-background outline-none text-[11px]"
            />
          </div>
        </div>

        {(filterField || filterValue) && (
          <button
            onClick={() => {
              setFilterField("");
              setFilterValue("");
            }}
            className="inline-flex items-center gap-1 h-7 px-2 rounded-md bg-brand/10 text-brand text-[10px]"
          >
            Filter: {filterField}={filterValue} <X className="h-3 w-3" />
          </button>
        )}

        <span className="text-[10px] text-muted-foreground ml-2">
          {filtered.length} of {rows.length}
        </span>

        <div className="ml-auto flex items-center gap-0.5 border border-border rounded-md p-0.5">
          <ViewBtn icon={Grid3x3} label="Cards" mode="cards" current={view} onClick={setView} />
          <ViewBtn icon={List} label="List" mode="list" current={view} onClick={setView} />
          <ViewBtn icon={LayoutGrid} label="Kanban" mode="kanban" current={view} onClick={setView} />
          <ViewBtn icon={LayoutPanelLeft} label="Canvas" mode="canvas" current={view} onClick={setView} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-muted/20">
        {children ?? (
          rows && columns ? (
            view === "list" ? (
              <DataTable rows={filtered} columns={columns} toRecord={toRecord} onDelete={onDelete} />
            ) : view === "cards" ? (
              <CardGrid rows={filtered} columns={columns} toRecord={toRecord} onDelete={onDelete} />
            ) : view === "kanban" && kanbanField ? (
              <KanbanBoard rows={filtered} columns={columns} field={kanbanField} toRecord={toRecord} />
            ) : (
              <ComingSoon module={module} view={view} />
            )
          ) : (
            <ComingSoon module={module} view={view} />
          )
        )}
      </div>

      <CreateDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        module={module}
        fields={createFields}
        onSubmit={onCreate}
      />
      <FilterDialog
        open={filterOpen}
        onOpenChange={setFilterOpen}
        columns={columns}
        currentField={filterField}
        currentValue={filterValue}
        onApply={(f, v) => {
          setFilterField(f);
          setFilterValue(v);
          setFilterOpen(false);
        }}
      />
    </div>
  );
}

const DataTable = memo(DataTableImpl) as typeof DataTableImpl;
function DataTableImpl<T extends Row>({
  rows,
  columns,
  toRecord,
  onDelete,
}: {
  rows: T[];
  columns: Column<T>[];
  toRecord?: (row: T) => { title: string; subtitle?: string; fields?: { label: string; value: string }[] };
  onDelete: (ids: (string | number)[]) => void;
}) {
  const { openRightPanel } = useShell();
  const [selected, setSelected] = useState<Set<string | number>>(new Set());

  const toggle = (id: string | number) => {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  };

  const handleDelete = () => {
    if (selected.size === 0) return;
    onDelete([...selected]);
    setSelected(new Set());
  };

  return (
    <div className="m-4 rounded-lg border border-border bg-background overflow-hidden">
      {selected.size > 0 && (
        <div className="bg-brand/5 border-b border-border px-3 py-1.5 text-[11px] flex items-center gap-3">
          <span className="text-brand font-medium">{selected.size} selected</span>
          <button
            onClick={() => toast.info("Assign", { description: "Pick an owner from the team" })}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
          >
            Assign
          </button>
          <button
            onClick={() => toast.success(`Email queued to ${selected.size} contact${selected.size > 1 ? "s" : ""}`)}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
          >
            <Mail className="h-3 w-3" /> Email
          </button>
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-600 inline-flex items-center gap-1"
          >
            <Trash2 className="h-3 w-3" /> Delete
          </button>
          <button
            onClick={() => setSelected(new Set())}
            className="ml-auto text-muted-foreground hover:text-foreground"
          >
            Clear
          </button>
        </div>
      )}
      <table className="w-full text-xs">
        <thead className="bg-muted/40 text-[10px] uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="w-8 px-3 py-2">
              <input
                type="checkbox"
                checked={selected.size === rows.length && rows.length > 0}
                onChange={() =>
                  setSelected(selected.size === rows.length ? new Set() : new Set(rows.map((r) => r.id)))
                }
                className="rounded border-border"
              />
            </th>
            {columns.map((c) => (
              <th key={c.key} style={{ width: c.width }} className="text-left font-medium px-3 py-2">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="text-center py-8 text-muted-foreground">
                No records match your search.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={row.id}
                className="border-t border-border hover:bg-muted/30 cursor-pointer"
                onClick={() => toRecord && openRightPanel(toRecord(row))}
              >
                <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                  <input
                    type="checkbox"
                    checked={selected.has(row.id)}
                    onChange={() => toggle(row.id)}
                    className="rounded border-border"
                  />
                </td>
                {columns.map((c) => (
                  <td key={c.key} className="px-3 py-2">
                    {c.render ? c.render(row) : String(row[c.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const CardGrid = memo(CardGridImpl) as typeof CardGridImpl;
function CardGridImpl<T extends Row>({
  rows,
  columns,
  toRecord,
  onDelete,
}: {
  rows: T[];
  columns: Column<T>[];
  toRecord?: (row: T) => { title: string; subtitle?: string; fields?: { label: string; value: string }[] };
  onDelete: (ids: (string | number)[]) => void;
}) {
  const { openRightPanel } = useShell();
  const [primary, secondary, ...rest] = columns;
  const detailCols = rest.slice(0, 4);

  if (rows.length === 0) {
    return (
      <div className="m-4 rounded-lg border border-dashed border-border bg-background p-8 text-center text-xs text-muted-foreground">
        No records match your search.
      </div>
    );
  }

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {rows.map((row) => {
        const title = primary?.render ? primary.render(row) : String(row[primary.key] ?? "");
        const sub = secondary
          ? secondary.render ? secondary.render(row) : String(row[secondary.key] ?? "")
          : null;
        return (
          <div
            key={row.id}
            className="rounded-lg border border-border bg-background p-4 hover:border-brand hover:shadow-sm transition-all flex flex-col gap-2 group relative"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm("Delete this record?")) onDelete([row.id]);
              }}
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/10 text-muted-foreground hover:text-red-500"
              aria-label="Delete"
            >
              <Trash2 className="h-3 w-3" />
            </button>
            <button
              onClick={() => toRecord && openRightPanel(toRecord(row))}
              className="text-left"
            >
              <div className="flex items-start gap-2.5">
                <div className="h-8 w-8 rounded-full bg-brand/10 text-brand text-xs font-medium flex items-center justify-center shrink-0">
                  {String(row[primary.key] ?? "?").slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{title}</div>
                  {sub && <div className="text-[10px] text-muted-foreground truncate">{sub}</div>}
                </div>
              </div>
              {detailCols.length > 0 && (
                <div className="space-y-1 pt-2 mt-2 border-t border-border">
                  {detailCols.map((c) => (
                    <div key={c.key} className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-muted-foreground text-[10px] uppercase tracking-wider">
                        {c.label}
                      </span>
                      <span className="truncate">
                        {c.render ? c.render(row) : String(row[c.key] ?? "")}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}

const KanbanBoard = memo(KanbanBoardImpl) as typeof KanbanBoardImpl;
function KanbanBoardImpl<T extends Row>({
  rows,
  columns,
  field,
  toRecord,
}: {
  rows: T[];
  columns: Column<T>[];
  field: keyof T & string;
  toRecord?: (row: T) => { title: string; subtitle?: string; fields?: { label: string; value: string }[] };
}) {
  const { openRightPanel } = useShell();
  const stages = Array.from(new Set(rows.map((r) => String(r[field]))));
  const primary = columns[0];
  const secondary = columns[1];

  return (
    <div className="p-4 h-full overflow-x-auto">
      <div className="flex gap-3 h-full">
        {stages.map((stage) => {
          const items = rows.filter((r) => String(r[field]) === stage);
          return (
            <div key={stage} className="w-64 shrink-0 flex flex-col">
              <div className="flex items-center justify-between mb-2 px-1">
                <span className="text-[11px] font-medium">{stage}</span>
                <span className="text-[10px] text-muted-foreground">{items.length}</span>
              </div>
              <div className="flex-1 space-y-2 bg-muted/30 rounded-lg p-2 overflow-y-auto">
                {items.map((row) => (
                  <button
                    key={row.id}
                    onClick={() => toRecord && openRightPanel(toRecord(row))}
                    className="w-full text-left rounded-md border border-border bg-background p-2.5 hover:border-brand transition-colors"
                  >
                    <div className="text-xs font-medium truncate">
                      {primary?.render ? primary.render(row) : String(row[primary.key] ?? "")}
                    </div>
                    {secondary && (
                      <div className="text-[10px] text-muted-foreground truncate mt-0.5">
                        {secondary.render ? secondary.render(row) : String(row[secondary.key] ?? "")}
                      </div>
                    )}
                  </button>
                ))}
                {items.length === 0 && (
                  <div className="text-center text-[10px] text-muted-foreground py-4">empty</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Action({
  icon: Icon,
  label,
  primary,
  onClick,
  disabled,
}: {
  icon: LucideIcon;
  label: string;
  primary?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md text-[11px] font-medium border transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
        primary
          ? "bg-brand text-brand-foreground border-brand hover:opacity-90"
          : "border-border text-foreground/80 hover:bg-muted hover:text-foreground"
      }`}
    >
      <Icon className="h-3 w-3" />
      {label}
    </button>
  );
}

function ViewBtn({
  icon: Icon,
  label,
  mode,
  current,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  mode: ViewMode;
  current: ViewMode;
  onClick: (m: ViewMode) => void;
}) {
  const active = current === mode;
  return (
    <button
      onClick={() => onClick(mode)}
      title={label}
      className={`h-6 px-2 rounded text-[10px] font-medium transition-colors inline-flex items-center gap-1 ${
        active ? "bg-brand/10 text-brand" : "text-muted-foreground hover:text-foreground hover:bg-muted"
      }`}
    >
      <Icon className="h-3 w-3" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

function ComingSoon({ module, view }: { module: string; view: ViewMode }) {
  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-lg border border-dashed border-border bg-background p-8 text-center">
        <div className="mx-auto h-10 w-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center mb-3">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="text-sm font-medium mb-1">{module} · {view} view</div>
        <div className="text-xs text-muted-foreground">
          {view === "canvas" ? "Canvas view coming soon." : "No data yet for this view."}
        </div>
      </div>
    </div>
  );
}

function CreateDialog({
  open,
  onOpenChange,
  module,
  fields,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  module: string;
  fields?: CreateField[];
  onSubmit: (record: Row) => void;
}) {
  const [form, setForm] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fields) return;
    const missing = fields.filter((f) => f.required && !form[f.key]?.trim()).map((f) => f.label);
    if (missing.length > 0) {
      toast.error(`Required: ${missing.join(", ")}`);
      return;
    }
    const record: Row = { id: "" };
    fields.forEach((f) => {
      record[f.key] = form[f.key] ?? f.default ?? "";
    });
    onSubmit(record);
    setForm({});
  };

  if (!fields) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New {module.replace(/s$/, "")}</DialogTitle>
          <DialogDescription>Fill in the details to create a new record.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          {fields.map((f) => (
            <FormField
              key={f.key}
              field={f}
              value={form[f.key] ?? f.default ?? ""}
              onChange={(v) => setForm({ ...form, [f.key]: v })}
            />
          ))}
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
              className="h-9 px-4 rounded-md bg-brand text-brand-foreground text-xs font-medium hover:opacity-90"
            >
              Create
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function FormField({
  field,
  value,
  onChange,
}: {
  field: CreateField;
  value: string;
  onChange: (v: string) => void;
}) {
  const type = field.type ?? "text";
  return (
    <label className="block">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
        {field.label}
        {field.required && <span className="text-red-500"> *</span>}
      </div>
      {type === "select" ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-9 px-3 rounded-md border border-border bg-background focus:border-brand outline-none text-sm"
        >
          <option value="">— Select —</option>
          {field.options?.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={3}
          className="w-full px-3 py-2 rounded-md border border-border bg-background focus:border-brand outline-none text-sm resize-none"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className="w-full h-9 px-3 rounded-md border border-border bg-background focus:border-brand outline-none text-sm"
        />
      )}
    </label>
  );
}

function FilterDialog<T>({
  open,
  onOpenChange,
  columns,
  currentField,
  currentValue,
  onApply,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  columns?: Column<T>[];
  currentField: string;
  currentValue: string;
  onApply: (field: string, value: string) => void;
}) {
  const [field, setField] = useState(currentField);
  const [value, setValue] = useState(currentValue);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Filter records</DialogTitle>
          <DialogDescription>Filter to rows where a column contains a value.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <label className="block">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Column</div>
            <select
              value={field}
              onChange={(e) => setField(e.target.value)}
              className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm"
            >
              <option value="">— Pick a column —</option>
              {columns?.map((c) => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Contains</div>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="value"
              className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm"
            />
          </label>
        </div>
        <DialogFooter>
          <button
            onClick={() => {
              onApply("", "");
            }}
            className="h-9 px-4 rounded-md border border-border hover:bg-muted text-xs"
          >
            Clear filter
          </button>
          <button
            onClick={() => onApply(field, value)}
            className="h-9 px-4 rounded-md bg-brand text-brand-foreground text-xs font-medium hover:opacity-90"
          >
            Apply
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
