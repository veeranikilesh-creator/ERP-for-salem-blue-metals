"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  LEADS, CONTACTS, ACCOUNTS, DEALS, ACTIVITIES, REPORTS, DASHBOARDS,
  CAMPAIGNS, PRODUCTS, INVOICES, QUOTATIONS, SALES_ORDERS, PAYMENTS,
  EXPENSES, TAX_RETURNS, STOCK, WAREHOUSES, STOCK_ALERTS, VENDORS,
  PURCHASE_ORDERS, EMPLOYEES, DEPARTMENTS, LEAVE_REQUESTS, PAYROLL,
  WORK_ORDERS, BOMS, USERS, AUDIT_LOG,
} from "./demo-data";

export type ModuleKey =
  | "leads" | "contacts" | "accounts" | "deals" | "activities" | "campaigns"
  | "products" | "reports" | "dashboards"
  | "invoices" | "quotations" | "sales-orders"
  | "payments" | "expenses" | "tax-returns"
  | "stock" | "warehouses" | "stock-alerts"
  | "vendors" | "purchase-orders"
  | "employees" | "departments" | "leave-requests" | "payroll"
  | "work-orders" | "bom"
  | "users" | "audit-log";

export type Row = { id: string | number; [key: string]: unknown };

type ModuleMap = Record<ModuleKey, Row[]>;

type Notice = { id: string; title: string; body: string; ts: number; read: boolean };

interface State {
  data: ModuleMap;
  notifications: Notice[];
  createRecord: (key: ModuleKey, record: Row) => void;
  updateRecord: (key: ModuleKey, id: string | number, patch: Partial<Row>) => void;
  deleteRecords: (key: ModuleKey, ids: (string | number)[]) => void;
  importRecords: (key: ModuleKey, records: Row[]) => void;
  resetModule: (key: ModuleKey) => void;
  resetAll: () => void;
  markNoticeRead: (id: string) => void;
  markAllRead: () => void;
  pushNotice: (title: string, body: string) => void;
}

const SEED: ModuleMap = {
  leads: LEADS,
  contacts: CONTACTS,
  accounts: ACCOUNTS,
  deals: DEALS,
  activities: ACTIVITIES,
  campaigns: CAMPAIGNS,
  products: PRODUCTS,
  reports: REPORTS,
  dashboards: DASHBOARDS,
  invoices: INVOICES,
  quotations: QUOTATIONS,
  "sales-orders": SALES_ORDERS,
  payments: PAYMENTS,
  expenses: EXPENSES,
  "tax-returns": TAX_RETURNS,
  stock: STOCK,
  warehouses: WAREHOUSES,
  "stock-alerts": STOCK_ALERTS,
  vendors: VENDORS,
  "purchase-orders": PURCHASE_ORDERS,
  employees: EMPLOYEES,
  departments: DEPARTMENTS,
  "leave-requests": LEAVE_REQUESTS,
  payroll: PAYROLL,
  "work-orders": WORK_ORDERS,
  bom: BOMS,
  users: USERS,
  "audit-log": AUDIT_LOG,
};

export const useAdminStore = create<State>()(
  persist(
    (set) => ({
      data: SEED,
      notifications: [
        { id: "n1", title: "Invoice INV-2026-089 is overdue", body: "Initech · ₹54,000", ts: Date.now() - 3600_000, read: false },
        { id: "n2", title: "3 leave requests pending approval", body: "HR & Payroll", ts: Date.now() - 7200_000, read: false },
        { id: "n3", title: "Stock alert: USB-C Cable 2m is out", body: "WH-BLR", ts: Date.now() - 86400_000, read: false },
      ],
      createRecord: (key, record) =>
        set((s) => ({ data: { ...s.data, [key]: [...s.data[key], record] } })),
      updateRecord: (key, id, patch) =>
        set((s) => ({
          data: {
            ...s.data,
            [key]: s.data[key].map((r) => (r.id === id ? { ...r, ...patch } : r)),
          },
        })),
      deleteRecords: (key, ids) =>
        set((s) => ({
          data: { ...s.data, [key]: s.data[key].filter((r) => !ids.includes(r.id)) },
        })),
      importRecords: (key, records) =>
        set((s) => ({ data: { ...s.data, [key]: [...s.data[key], ...records] } })),
      resetModule: (key) =>
        set((s) => ({ data: { ...s.data, [key]: SEED[key] } })),
      resetAll: () => set({ data: SEED }),
      markNoticeRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),
      markAllRead: () =>
        set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      pushNotice: (title, body) =>
        set((s) => ({
          notifications: [
            { id: `n${Date.now()}`, title, body, ts: Date.now(), read: false },
            ...s.notifications,
          ].slice(0, 50),
        })),
    }),
    {
      name: "sasha-admin-data",
      version: 1,
      partialize: (state) => ({ data: state.data }),
    },
  ),
);

export const newId = (prefix: string) =>
  `${prefix}-${Date.now().toString(36).toUpperCase().slice(-5)}`;

export function toCSV(rows: Row[]): string {
  if (rows.length === 0) return "";
  const cols = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
}

export function downloadCSV(filename: string, rows: Row[]) {
  const csv = toCSV(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseCSV(text: string): Row[] {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const cols = lines[0].split(",").map((c) => c.trim());
  return lines.slice(1).map((line, i) => {
    const cells = line.match(/(".*?"|[^,]+)/g) ?? [];
    const obj: Row = { id: `IMP-${Date.now()}-${i}` };
    cols.forEach((c, idx) => {
      const v = cells[idx]?.trim().replace(/^"|"$/g, "").replace(/""/g, '"') ?? "";
      obj[c] = v;
    });
    return obj;
  });
}

export const MODULE_LABELS: Record<ModuleKey, { label: string; path: string }> = {
  leads: { label: "Leads", path: "/admin/leads" },
  contacts: { label: "Contacts", path: "/admin/contacts" },
  accounts: { label: "Accounts", path: "/admin/accounts" },
  deals: { label: "Deals", path: "/admin/deals" },
  activities: { label: "Activities", path: "/admin/activities" },
  campaigns: { label: "Campaigns", path: "/admin/campaigns" },
  products: { label: "Products", path: "/admin/products" },
  reports: { label: "Reports", path: "/admin/reports" },
  dashboards: { label: "Dashboards", path: "/admin/dashboards" },
  invoices: { label: "Invoices", path: "/admin/invoices" },
  quotations: { label: "Quotations", path: "/admin/quotations" },
  "sales-orders": { label: "Sales Orders", path: "/admin/sales-orders" },
  payments: { label: "Payments", path: "/admin/payments" },
  expenses: { label: "Expenses", path: "/admin/expenses" },
  "tax-returns": { label: "Tax Returns", path: "/admin/tax-returns" },
  stock: { label: "Stock", path: "/admin/stock" },
  warehouses: { label: "Warehouses", path: "/admin/warehouses" },
  "stock-alerts": { label: "Stock Alerts", path: "/admin/stock-alerts" },
  vendors: { label: "Vendors", path: "/admin/vendors" },
  "purchase-orders": { label: "Purchase Orders", path: "/admin/purchase-orders" },
  employees: { label: "Employees", path: "/admin/employees" },
  departments: { label: "Departments", path: "/admin/departments" },
  "leave-requests": { label: "Leave Requests", path: "/admin/leave-requests" },
  payroll: { label: "Payroll", path: "/admin/payroll" },
  "work-orders": { label: "Work Orders", path: "/admin/work-orders" },
  bom: { label: "BOM", path: "/admin/bom" },
  users: { label: "Users", path: "/admin/users" },
  "audit-log": { label: "Audit Log", path: "/admin/audit-log" },
};
