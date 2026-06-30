"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { toast } from "sonner";
import {
  Search,
  Plus,
  Filter,
  Download,
  ArrowUpDown,
  MoreHorizontal,
  Edit,
  Trash2,
  Package,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  ArrowRightLeft,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const statusConfig: Record<string, { color: string; icon: React.ElementType }> = {
  "In Stock": {
    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    icon: CheckCircle2,
  },
  "Low Stock": {
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    icon: AlertTriangle,
  },
  "Out of Stock": {
    color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    icon: XCircle,
  },
};

type Item = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  reorderPoint: number;
  warehouse: string;
  status: string;
};

type SortField = "id" | "name" | "category" | "quantity" | "unitPrice" | "warehouse";

type FormState = {
  name: string;
  category: string;
  quantity: string;
  unit: string;
  unitPrice: string;
  reorderPoint: string;
  warehouse: string;
};

const blankForm: FormState = {
  name: "",
  category: "Raw Materials",
  quantity: "0",
  unit: "pcs",
  unitPrice: "",
  reorderPoint: "0",
  warehouse: "Warehouse A",
};

export function InventoryGrid() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Item | null>(null);
  const [form, setForm] = useState<FormState>(blankForm);
  const [busy, setBusy] = useState(false);
  const [adjustOpen, setAdjustOpen] = useState(false);
  const [adjusting, setAdjusting] = useState<Item | null>(null);
  const [adjustDelta, setAdjustDelta] = useState("0");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/inventory", { cache: "no-store" });
      const data = await res.json();
      setItems(data.items ?? []);
    } catch {
      toast.error("Failed to load inventory");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);

  const filteredItems = useMemo(() => {
    let result = [...items];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.id.toLowerCase().includes(q) ||
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.warehouse.toLowerCase().includes(q),
      );
    }
    if (categoryFilter !== "all") result = result.filter((it) => it.category === categoryFilter);
    if (statusFilter !== "all") result = result.filter((it) => it.status === statusFilter);
    result.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case "id": comparison = a.id.localeCompare(b.id); break;
        case "name": comparison = a.name.localeCompare(b.name); break;
        case "category": comparison = a.category.localeCompare(b.category); break;
        case "quantity": comparison = a.quantity - b.quantity; break;
        case "unitPrice": comparison = a.unitPrice - b.unitPrice; break;
        case "warehouse": comparison = a.warehouse.localeCompare(b.warehouse); break;
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });
    return result;
  }, [items, searchQuery, categoryFilter, statusFilter, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDirection("asc"); }
  };

  const openNew = () => { setEditing(null); setForm(blankForm); setDialogOpen(true); };
  const openEdit = (it: Item) => {
    setEditing(it);
    setForm({
      name: it.name,
      category: it.category,
      quantity: String(it.quantity),
      unit: it.unit,
      unitPrice: String(it.unitPrice),
      reorderPoint: String(it.reorderPoint),
      warehouse: it.warehouse,
    });
    setDialogOpen(true);
  };

  const submit = async () => {
    if (!form.name.trim() || !form.unitPrice) {
      toast.error("Name and unit price required"); return;
    }
    setBusy(true);
    try {
      const payload = {
        name: form.name.trim(),
        category: form.category,
        quantity: Number(form.quantity) || 0,
        unit: form.unit,
        unitPrice: Number(form.unitPrice),
        reorderPoint: Number(form.reorderPoint) || 0,
        warehouse: form.warehouse,
      };
      const res = editing
        ? await fetch(`/api/inventory/${editing.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
        : await fetch("/api/inventory", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Save failed");
      }
      toast.success(editing ? "Item updated" : "Item added");
      setDialogOpen(false);
      await load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (item: Item) => {
    if (!confirm(`Delete ${item.name} (${item.id})?`)) return;
    try {
      const res = await fetch(`/api/inventory/${item.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Item deleted");
      await load();
    } catch { toast.error("Delete failed"); }
  };

  const openAdjust = (it: Item) => { setAdjusting(it); setAdjustDelta("0"); setAdjustOpen(true); };
  const submitAdjust = async () => {
    if (!adjusting) return;
    const delta = Number(adjustDelta);
    if (!Number.isFinite(delta)) { toast.error("Invalid delta"); return; }
    const newQty = Math.max(0, adjusting.quantity + delta);
    try {
      const res = await fetch(`/api/inventory/${adjusting.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQty }),
      });
      if (!res.ok) throw new Error();
      toast.success(`Stock adjusted (${delta >= 0 ? "+" : ""}${delta})`);
      setAdjustOpen(false);
      await load();
    } catch { toast.error("Adjust failed"); }
  };

  const exportCsv = () => {
    const rows = [
      ["SKU", "Name", "Category", "Qty", "Unit", "Unit Price", "Reorder Point", "Warehouse", "Status"],
      ...filteredItems.map((i) => [i.id, i.name, i.category, i.quantity, i.unit, i.unitPrice.toFixed(2), i.reorderPoint, i.warehouse, i.status]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `inventory-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported");
  };

  const totalValue = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const lowStockCount = items.filter((i) => i.status === "Low Stock").length;
  const outOfStockCount = items.filter((i) => i.status === "Out of Stock").length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-[#2563EB]/10 flex items-center justify-center">
              <Package className="h-4 w-4 text-[#2563EB]" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Items</p>
              <p className="text-lg font-bold">{items.length} SKUs</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center">
              <span className="text-brand text-sm font-bold">₹</span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Value</p>
              <p className="text-lg font-bold">₹{totalValue.toLocaleString("en-IN")}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Low Stock</p>
              <p className="text-lg font-bold text-amber-600 dark:text-amber-400">{lowStockCount} items</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Out of Stock</p>
              <p className="text-lg font-bold text-red-600 dark:text-red-400">{outOfStockCount} items</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base font-semibold">Inventory Items</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                {loading ? "Loading…" : `${filteredItems.length} items shown`}
              </CardDescription>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input placeholder="Search inventory..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-9 pl-8 w-48 text-sm" />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="h-9 w-36 text-sm">
                  <Filter className="h-3.5 w-3.5 mr-1" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((cat) => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-9 w-32 text-sm"><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="In Stock">In Stock</SelectItem>
                  <SelectItem value="Low Stock">Low Stock</SelectItem>
                  <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" className="h-9 gap-1.5 text-sm" onClick={exportCsv}>
                <Download className="h-3.5 w-3.5" />
                Export
              </Button>
              <Button size="sm" className="h-9 gap-1.5 text-sm bg-[#2563EB] hover:bg-[#1d4ed8]" onClick={openNew}>
                <Plus className="h-3.5 w-3.5" />
                Add Item
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs font-semibold">
                  <Button variant="ghost" size="sm" className="h-auto p-0 font-semibold text-xs hover:bg-transparent" onClick={() => handleSort("id")}>
                    SKU <ArrowUpDown className="h-3 w-3 ml-1" />
                  </Button>
                </TableHead>
                <TableHead className="text-xs font-semibold">
                  <Button variant="ghost" size="sm" className="h-auto p-0 font-semibold text-xs hover:bg-transparent" onClick={() => handleSort("name")}>
                    Item Name <ArrowUpDown className="h-3 w-3 ml-1" />
                  </Button>
                </TableHead>
                <TableHead className="text-xs font-semibold">Category</TableHead>
                <TableHead className="text-xs font-semibold">
                  <Button variant="ghost" size="sm" className="h-auto p-0 font-semibold text-xs hover:bg-transparent" onClick={() => handleSort("quantity")}>
                    Qty <ArrowUpDown className="h-3 w-3 ml-1" />
                  </Button>
                </TableHead>
                <TableHead className="text-xs font-semibold">Stock Level</TableHead>
                <TableHead className="text-xs font-semibold text-right">Unit Price</TableHead>
                <TableHead className="text-xs font-semibold text-right">Total Value</TableHead>
                <TableHead className="text-xs font-semibold">Warehouse</TableHead>
                <TableHead className="text-xs font-semibold">Status</TableHead>
                <TableHead className="text-xs font-semibold w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => {
                const stockPercent = Math.min(100, (item.quantity / Math.max(1, item.reorderPoint * 5)) * 100);
                const StatusIcon = statusConfig[item.status]?.icon || Package;
                return (
                  <TableRow key={item.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                    <TableCell className="text-xs font-mono text-muted-foreground">{item.id}</TableCell>
                    <TableCell className="text-sm font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[10px] font-medium">{item.category}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">{item.quantity} {item.unit}</TableCell>
                    <TableCell className="w-28">
                      <div className="space-y-1">
                        <Progress
                          value={stockPercent}
                          className={`h-1.5 ${item.status === "Out of Stock" ? "[&>div]:bg-red-500" : item.status === "Low Stock" ? "[&>div]:bg-amber-500" : "[&>div]:bg-emerald-500"}`}
                        />
                        <span className="text-[10px] text-muted-foreground">Reorder at {item.reorderPoint}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-right">₹{item.unitPrice.toFixed(2)}</TableCell>
                    <TableCell className="text-sm font-medium text-right">₹{(item.quantity * item.unitPrice).toLocaleString("en-IN")}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.warehouse}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${statusConfig[item.status]?.color ?? ""}`}>
                        <StatusIcon className="h-3 w-3" />
                        {item.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2" onClick={() => openEdit(item)}>
                            <Edit className="h-3.5 w-3.5" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2" onClick={() => openAdjust(item)}>
                            <ArrowRightLeft className="h-3.5 w-3.5" /> Adjust Stock
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-red-600" onClick={() => remove(item)}>
                            <Trash2 className="h-3.5 w-3.5" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? `Edit ${editing.id}` : "Add Item"}</DialogTitle>
            <DialogDescription>{editing ? "Update item details." : "Create a new inventory item."}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="category">Category</Label>
                <Input id="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="warehouse">Warehouse</Label>
                <Input id="warehouse" value={form.warehouse} onChange={(e) => setForm({ ...form, warehouse: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="quantity">Qty</Label>
                <Input id="quantity" type="number" min="0" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="unit">Unit</Label>
                <Input id="unit" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reorderPoint">Reorder</Label>
                <Input id="reorderPoint" type="number" min="0" value={form.reorderPoint} onChange={(e) => setForm({ ...form, reorderPoint: e.target.value })} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="unitPrice">Unit Price</Label>
              <Input id="unitPrice" type="number" step="0.01" min="0" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={busy}>Cancel</Button>
            <Button onClick={submit} disabled={busy} className="bg-[#2563EB] hover:bg-[#1d4ed8]">
              {busy ? "Saving…" : editing ? "Save changes" : "Add item"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Adjust Stock Dialog */}
      <Dialog open={adjustOpen} onOpenChange={setAdjustOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Adjust Stock</DialogTitle>
            <DialogDescription>{adjusting?.name} — current: {adjusting?.quantity} {adjusting?.unit}</DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            <Label htmlFor="delta">Delta (use negative to decrease)</Label>
            <Input id="delta" type="number" value={adjustDelta} onChange={(e) => setAdjustDelta(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAdjustOpen(false)}>Cancel</Button>
            <Button onClick={submitAdjust} className="bg-[#2563EB] hover:bg-[#1d4ed8]">Apply</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
