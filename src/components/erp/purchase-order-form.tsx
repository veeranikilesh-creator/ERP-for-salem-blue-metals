"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Plus,
  Trash2,
  Save,
  Send,
  X,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface LineItem {
  id: number;
  item: string;
  description: string;
  quantity: number;
  unitPrice: number;
  unit: string;
}

const vendors = [
  "SteelCorp Industries",
  "DigitalReach Agency",
  "FixAll Services",
  "AIG Corporate",
  "Amazon Web Services",
  "Staples Business",
  "McKinsey & Co",
];

const itemCatalog = [
  { name: "Steel Rods (10mm)", price: 12.5, unit: "pcs" },
  { name: "Circuit Board Assembly", price: 85.0, unit: "pcs" },
  { name: "Industrial Adhesive", price: 28.75, unit: "tubes" },
  { name: "Copper Wire Spool", price: 67.5, unit: "spools" },
  { name: "LED Display Module", price: 145.0, unit: "pcs" },
  { name: "Safety Gloves (Box)", price: 15.0, unit: "boxes" },
  { name: "Hydraulic Pump", price: 890.0, unit: "pcs" },
  { name: "Plastic Pellets (50kg)", price: 42.0, unit: "bags" },
];

const emptyLineItem = (): LineItem => ({
  id: Date.now() + Math.floor(Math.random() * 1000),
  item: "",
  description: "",
  quantity: 1,
  unitPrice: 0,
  unit: "pcs",
});

export function PurchaseOrderForm() {
  const [lineItems, setLineItems] = useState<LineItem[]>([emptyLineItem()]);
  const [vendor, setVendor] = useState("");
  const [shipTo, setShipTo] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentTerms, setPaymentTerms] = useState("net30");
  const [busy, setBusy] = useState<"draft" | "submit" | null>(null);

  const reset = () => {
    setLineItems([emptyLineItem()]);
    setVendor("");
    setShipTo("");
    setNotes("");
    setPaymentTerms("net30");
  };

  const save = async (status: "draft" | "submitted") => {
    if (!vendor) { toast.error("Vendor is required"); return; }
    const validItems = lineItems.filter((it) => it.item && it.quantity > 0);
    if (validItems.length === 0) { toast.error("Add at least one line item"); return; }
    setBusy(status === "draft" ? "draft" : "submit");
    try {
      const res = await fetch("/api/purchase-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vendor,
          status,
          notes: [shipTo && `Ship to: ${shipTo}`, `Terms: ${paymentTerms}`, notes].filter(Boolean).join("\n"),
          items: validItems.map((it) => ({
            sku: it.item,
            name: it.description || it.item,
            quantity: it.quantity,
            unitPrice: it.unitPrice,
          })),
          taxRate: 0.08,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Save failed");
      }
      const data = await res.json();
      toast.success(status === "draft" ? `Draft saved (${data.order.id})` : `PO ${data.order.id} submitted`);
      reset();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(null);
    }
  };

  const addItem = () => {
    setLineItems([...lineItems, emptyLineItem()]);
  };

  const removeItem = (id: number) => {
    if (lineItems.length > 1) {
      setLineItems(lineItems.filter((item) => item.id !== id));
    }
  };

  const updateItem = (id: number, field: keyof LineItem, value: string | number) => {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleItemSelect = (id: number, itemName: string) => {
    const catalogItem = itemCatalog.find((i) => i.name === itemName);
    if (catalogItem) {
      setLineItems(
        lineItems.map((item) =>
          item.id === id
            ? {
                ...item,
                item: catalogItem.name,
                unitPrice: catalogItem.price,
                unit: catalogItem.unit,
              }
            : item
        )
      );
    }
  };

  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="space-y-4 max-w-5xl">
      {/* Form Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">New Purchase Order</h2>
          <p className="text-sm text-muted-foreground">
            Create and submit a new purchase order for approval
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 text-sm" onClick={reset} disabled={busy !== null}>
            <X className="h-3.5 w-3.5" />
            Cancel
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 text-sm" onClick={() => save("draft")} disabled={busy !== null}>
            <Save className="h-3.5 w-3.5" />
            {busy === "draft" ? "Saving…" : "Save Draft"}
          </Button>
          <Button size="sm" className="gap-1.5 text-sm bg-[#2563EB] hover:bg-[#1d4ed8]" onClick={() => save("submitted")} disabled={busy !== null}>
            <Send className="h-3.5 w-3.5" />
            {busy === "submit" ? "Submitting…" : "Submit for Approval"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* PO Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* Order Info */}
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#2563EB]" />
                Order Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-medium">PO Number</Label>
                  <Input
                    value="PO-2025-0042"
                    readOnly
                    className="h-9 text-sm bg-muted"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-medium">Order Date</Label>
                  <div className="relative">
                    <Input
                      type="date"
                      defaultValue="2025-06-11"
                      className="h-9 text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-medium">Vendor *</Label>
                  <Select value={vendor} onValueChange={setVendor}>
                    <SelectTrigger className="h-9 text-sm">
                      <SelectValue placeholder="Select vendor" />
                    </SelectTrigger>
                    <SelectContent>
                      {vendors.map((v) => (
                        <SelectItem key={v} value={v}>
                          {v}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-medium">Payment Terms</Label>
                  <Select value={paymentTerms} onValueChange={setPaymentTerms}>
                    <SelectTrigger className="h-9 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="net15">Net 15</SelectItem>
                      <SelectItem value="net30">Net 30</SelectItem>
                      <SelectItem value="net45">Net 45</SelectItem>
                      <SelectItem value="net60">Net 60</SelectItem>
                      <SelectItem value="cod">Cash on Delivery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-medium">Ship To</Label>
                <Input
                  placeholder="Enter delivery address"
                  value={shipTo}
                  onChange={(e) => setShipTo(e.target.value)}
                  className="h-9 text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Line Items */}
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">
                  Line Items
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-xs"
                  onClick={addItem}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Item
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs font-semibold w-[200px]">
                      Item
                    </TableHead>
                    <TableHead className="text-xs font-semibold">
                      Description
                    </TableHead>
                    <TableHead className="text-xs font-semibold w-20">
                      Qty
                    </TableHead>
                    <TableHead className="text-xs font-semibold w-24">
                      Unit Price
                    </TableHead>
                    <TableHead className="text-xs font-semibold w-24 text-right">
                      Total
                    </TableHead>
                    <TableHead className="text-xs font-semibold w-12"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lineItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Select
                          value={item.item}
                          onValueChange={(val) => handleItemSelect(item.id, val)}
                        >
                          <SelectTrigger className="h-8 text-xs">
                            <SelectValue placeholder="Select item" />
                          </SelectTrigger>
                          <SelectContent>
                            {itemCatalog.map((cat) => (
                              <SelectItem key={cat.name} value={cat.name}>
                                {cat.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          placeholder="Description"
                          value={item.description}
                          onChange={(e) =>
                            updateItem(item.id, "description", e.target.value)
                          }
                          className="h-8 text-xs"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) =>
                            updateItem(
                              item.id,
                              "quantity",
                              parseInt(e.target.value) || 0
                            )
                          }
                          className="h-8 text-xs"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min={0}
                          step={0.01}
                          value={item.unitPrice}
                          onChange={(e) =>
                            updateItem(
                              item.id,
                              "unitPrice",
                              parseFloat(e.target.value) || 0
                            )
                          }
                          className="h-8 text-xs"
                        />
                      </TableCell>
                      <TableCell className="text-sm font-medium text-right">
                        ${(item.quantity * item.unitPrice).toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                          onClick={() => removeItem(item.id)}
                          disabled={lineItems.length === 1}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">
                Additional Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter any additional notes or instructions for this purchase order..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="text-sm"
              />
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="space-y-4">
          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">
                Order Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">
                  ${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Tax (8%)</span>
                <span className="font-medium">
                  ${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-[#2563EB]">
                  ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">
                Approval Workflow
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    1
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium">Created</p>
                  <p className="text-xs text-muted-foreground">
                    Current step
                  </p>
                </div>
              </div>
              <div className="ml-4 border-l-2 border-muted h-4" />
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-xs font-semibold text-muted-foreground">
                    2
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Manager Review
                  </p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
              <div className="ml-4 border-l-2 border-muted h-4" />
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-xs font-semibold text-muted-foreground">
                    3
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Finance Approval
                  </p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
              <div className="ml-4 border-l-2 border-muted h-4" />
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-xs font-semibold text-muted-foreground">
                    4
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Dispatched
                  </p>
                  <p className="text-xs text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">
                Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-muted-foreground">
              <p>
                All purchase orders above $10,000 require manager approval before
                being sent to the finance department.
              </p>
              <p>
                Orders exceeding $50,000 require VP-level authorization in
                addition to standard approvals.
              </p>
              <p>
                Please ensure all line items have accurate descriptions and
                quantities before submitting.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
