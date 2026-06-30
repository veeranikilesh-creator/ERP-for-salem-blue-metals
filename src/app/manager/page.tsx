"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ShellProvider } from "@/components/admin/shell-context";
import { TopBar } from "@/components/admin/top-bar";
import { ManagerSidebar } from "@/components/admin/manager-sidebar";
import { RightPanel } from "@/components/admin/right-panel";
import { StatusBar } from "@/components/admin/status-bar";
import { AdminDashboard } from "@/components/erp/admin-dashboard";
import { DailySalesScreen } from "@/components/erp/daily-sales-screen";
import { CashSalesScreen } from "@/components/erp/cash-sales-screen";
import { CreditSalesScreen } from "@/components/erp/credit-sales-screen";
import { PurchaseExpensesScreen } from "@/components/erp/purchase-expenses-screen";
import { CashInHandScreen } from "@/components/erp/cash-in-hand-screen";
import { CreditCollectionScreen } from "@/components/erp/credit-collection-screen";
import { PlaceholderScreen } from "@/components/erp/placeholder-screen";
import { SettingsScreen } from "@/components/erp/settings-screen";
import { useERPStore } from "@/lib/erp-store";
import {
  FileText,
  Target,
  Users,
  Building2,
  Handshake,
  CalendarCheck,
  Megaphone,
  Factory,
  Cog,
  FileBarChart,
  BarChart3,
  Package,
  ShieldCheck,
  History,
} from "lucide-react";

const InvoicesScreen = () => (
  <PlaceholderScreen
    title="Invoices"
    module="Sales"
    icon={FileText}
    description="All invoices for cash and credit sales."
    stats={[
      { label: "Total Invoices", value: "156" },
      { label: "Paid", value: "120" },
      { label: "Pending", value: "28" },
      { label: "Overdue", value: "8" },
    ]}
    columns={[
      { key: "id", label: "Invoice" },
      { key: "customer", label: "Customer" },
      { key: "amount", label: "Amount", align: "right" },
      { key: "type", label: "Type" },
      { key: "date", label: "Date" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "INV-001", customer: "Raj Trading Co.", amount: "\u20b915,200", type: "Cash", date: "2025-06-30", status: "Paid" },
      { id: "INV-002", customer: "Sharma Enterprises", amount: "\u20b928,500", type: "Credit", date: "2025-06-30", status: "Pending" },
      { id: "INV-003", customer: "Patel Brothers", amount: "\u20b98,700", type: "Cash", date: "2025-06-30", status: "Paid" },
      { id: "INV-004", customer: "Gupta Industries", amount: "\u20b942,000", type: "Credit", date: "2025-06-29", status: "Overdue" },
      { id: "INV-005", customer: "Mehta & Sons", amount: "\u20b911,300", type: "Cash", date: "2025-06-29", status: "Paid" },
    ]}
  />
);

const LeadsScreen = () => (
  <PlaceholderScreen
    title="Leads"
    module="CRM"
    icon={Target}
    description="Manage your sales pipeline and track lead progress."
    stats={[
      { label: "Total Leads", value: "234" },
      { label: "Qualified", value: "89" },
      { label: "Converted", value: "56" },
      { label: "Lost", value: "12" },
    ]}
    columns={[
      { key: "id", label: "Lead" },
      { key: "company", label: "Company" },
      { key: "contact", label: "Contact" },
      { key: "value", label: "Value", align: "right" },
      { key: "stage", label: "Stage" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "LD-001", company: "TechVista Solutions", contact: "Arun Mehta", value: "\u20b94,50,000", stage: "Proposal", status: "Open" },
      { id: "LD-002", company: "GreenLeaf Organics", contact: "Neha Gupta", value: "\u20b92,80,000", stage: "Discovery", status: "Pending" },
      { id: "LD-003", company: "BuildRight Corp", contact: "Suresh Pillai", value: "\u20b97,20,000", stage: "Negotiation", status: "Open" },
      { id: "LD-004", company: "SwiftLogix", contact: "Meera Joshi", value: "\u20b91,90,000", stage: "Qualification", status: "Pending" },
      { id: "LD-005", company: "CloudNine Infotech", contact: "Rajesh Verma", value: "\u20b96,10,000", stage: "Closed Won", status: "Completed" },
    ]}
  />
);

const ContactsScreen = () => (
  <PlaceholderScreen
    title="Contacts"
    module="CRM"
    icon={Users}
    description="Your complete contact directory."
    stats={[
      { label: "Total Contacts", value: "1,204" },
      { label: "Customers", value: "486" },
      { label: "Vendors", value: "112" },
      { label: "Leads", value: "234" },
    ]}
    columns={[
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "phone", label: "Phone" },
      { key: "company", label: "Company" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { name: "Arun Mehta", email: "arun@techvista.in", phone: "+91 98765 43210", company: "TechVista Solutions", status: "Active" },
      { name: "Neha Gupta", email: "neha@greenleaf.in", phone: "+91 87654 32109", company: "GreenLeaf Organics", status: "Active" },
      { name: "Suresh Pillai", email: "suresh@buildright.in", phone: "+91 76543 21098", company: "BuildRight Corp", status: "Active" },
      { name: "Meera Joshi", email: "meera@swiftlogix.in", phone: "+91 65432 10987", company: "SwiftLogix", status: "Inactive" },
      { name: "Rajesh Verma", email: "rajesh@cloudnine.in", phone: "+91 54321 09876", company: "CloudNine Infotech", status: "Active" },
    ]}
  />
);

const AccountsScreen = () => (
  <PlaceholderScreen
    title="Accounts"
    module="CRM"
    icon={Building2}
    description="Manage business accounts and company relationships."
    stats={[
      { label: "Total Accounts", value: "312" },
      { label: "Enterprise", value: "45" },
      { label: "Mid-Market", value: "128" },
      { label: "SMB", value: "139" },
    ]}
    columns={[
      { key: "id", label: "Account" },
      { key: "name", label: "Name" },
      { key: "industry", label: "Industry" },
      { key: "revenue", label: "Revenue", align: "right" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "AC-001", name: "TechVista Solutions", industry: "IT Services", revenue: "\u20b912 Cr", status: "Active" },
      { id: "AC-002", name: "GreenLeaf Organics", industry: "Agriculture", revenue: "\u20b98.5 Cr", status: "Active" },
      { id: "AC-003", name: "BuildRight Corp", industry: "Construction", revenue: "\u20b922 Cr", status: "Active" },
      { id: "AC-004", name: "SwiftLogix", industry: "Logistics", revenue: "\u20b95.2 Cr", status: "Active" },
      { id: "AC-005", name: "CloudNine Infotech", industry: "Technology", revenue: "\u20b918 Cr", status: "Active" },
    ]}
  />
);

const DealsScreen = () => (
  <PlaceholderScreen
    title="Deals"
    module="CRM"
    icon={Handshake}
    description="Track deals through your sales pipeline."
    stats={[
      { label: "Total Deals", value: "87" },
      { label: "Open", value: "34" },
      { label: "Won", value: "41" },
      { label: "Lost", value: "12" },
    ]}
    columns={[
      { key: "id", label: "Deal" },
      { key: "name", label: "Name" },
      { key: "value", label: "Value", align: "right" },
      { key: "stage", label: "Stage" },
      { key: "closeDate", label: "Close Date" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "DL-001", name: "ERP Implementation - TechVista", value: "\u20b915,00,000", stage: "Proposal", closeDate: "2025-07-15", status: "Open" },
      { id: "DL-002", name: "Supply Chain Audit - GreenLeaf", value: "\u20b98,50,000", stage: "Negotiation", closeDate: "2025-07-20", status: "Pending" },
      { id: "DL-003", name: "Cloud Migration - BuildRight", value: "\u20b922,00,000", stage: "Closed Won", closeDate: "2025-06-25", status: "Completed" },
      { id: "DL-004", name: "Fleet Management - SwiftLogix", value: "\u20b96,80,000", stage: "Discovery", closeDate: "2025-08-01", status: "Open" },
      { id: "DL-005", name: "AI Integration - CloudNine", value: "\u20b918,50,000", stage: "Proposal", closeDate: "2025-07-30", status: "Pending" },
    ]}
  />
);

const ActivitiesScreen = () => (
  <PlaceholderScreen
    title="Activities"
    module="CRM"
    icon={CalendarCheck}
    description="Track meetings, calls, and tasks across your pipeline."
    stats={[
      { label: "Today", value: "12" },
      { label: "This Week", value: "47" },
      { label: "Completed", value: "189" },
      { label: "Overdue", value: "6" },
    ]}
    columns={[
      { key: "id", label: "ID" },
      { key: "type", label: "Type" },
      { key: "subject", label: "Subject" },
      { key: "date", label: "Date" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "ACT-001", type: "Meeting", subject: "ERP demo with TechVista", date: "2025-06-30", status: "Completed" },
      { id: "ACT-002", type: "Call", subject: "Follow up with GreenLeaf", date: "2025-06-30", status: "Pending" },
      { id: "ACT-003", type: "Email", subject: "Proposal to BuildRight", date: "2025-06-29", status: "Completed" },
      { id: "ACT-004", type: "Task", subject: "Prepare contract for SwiftLogix", date: "2025-07-01", status: "Open" },
      { id: "ACT-005", type: "Meeting", subject: "Review call with CloudNine", date: "2025-07-02", status: "Open" },
    ]}
  />
);

const CampaignsScreen = () => (
  <PlaceholderScreen
    title="Campaigns"
    module="CRM"
    icon={Megaphone}
    description="Manage marketing campaigns and track performance."
    stats={[
      { label: "Active", value: "8" },
      { label: "Completed", value: "23" },
      { label: "Total Leads", value: "1,450" },
      { label: "Conversion", value: "12.4%" },
    ]}
    columns={[
      { key: "id", label: "Campaign" },
      { key: "name", label: "Name" },
      { key: "channel", label: "Channel" },
      { key: "budget", label: "Budget", align: "right" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "CMP-001", name: "Q3 Product Launch", channel: "Email", budget: "\u20b92,50,000", status: "Active" },
      { id: "CMP-002", name: "Partner Outreach", channel: "LinkedIn", budget: "\u20b91,20,000", status: "Active" },
      { id: "CMP-003", name: "Annual Conference", channel: "Events", budget: "\u20b98,00,000", status: "Pending" },
      { id: "CMP-004", name: "Webinar Series", channel: "Zoom", budget: "\u20b980,000", status: "Active" },
      { id: "CMP-005", name: "Re-engagement Drip", channel: "Email", budget: "\u20b960,000", status: "Completed" },
    ]}
  />
);

const WorkOrdersScreen = () => (
  <PlaceholderScreen
    title="Work Orders"
    module="Manufacturing"
    icon={Factory}
    description="Track manufacturing work orders and production status."
    stats={[
      { label: "Total", value: "51" },
      { label: "In Progress", value: "12" },
      { label: "Completed", value: "34" },
      { label: "Delayed", value: "5" },
    ]}
    columns={[
      { key: "id", label: "Work Order" },
      { key: "product", label: "Product" },
      { key: "quantity", label: "Qty", align: "right" },
      { key: "due", label: "Due Date" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "WO-001", product: "Docking Station v1", quantity: "200", due: "2025-07-10", status: "In Progress" },
      { id: "WO-002", product: "USB-C Cable 2m", quantity: "1,500", due: "2025-06-28", status: "Completed" },
      { id: "WO-003", product: "27\" Monitor", quantity: "50", due: "2025-07-20", status: "In Progress" },
      { id: "WO-004", product: "Branded Notebook", quantity: "1,000", due: "2025-06-22", status: "Completed" },
      { id: "WO-005", product: "Mechanical Keyboard", quantity: "300", due: "2025-07-25", status: "Pending" },
    ]}
  />
);

const BomScreen = () => (
  <PlaceholderScreen
    title="Bill of Materials"
    module="Manufacturing"
    icon={Cog}
    description="Manage bills of materials for production."
    stats={[
      { label: "Active BOMs", value: "28" },
      { label: "Draft", value: "6" },
      { label: "Components", value: "342" },
      { label: "Products", value: "45" },
    ]}
    columns={[
      { key: "id", label: "BOM" },
      { key: "product", label: "Product" },
      { key: "version", label: "Version" },
      { key: "components", label: "Components", align: "right" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "BOM-001", product: "Docking Station v1", version: "v2.1", components: "18", status: "Active" },
      { id: "BOM-002", product: "USB-C Cable 2m", version: "v1.3", components: "5", status: "Active" },
      { id: "BOM-003", product: "27\" Monitor", version: "v3.0", components: "24", status: "Active" },
      { id: "BOM-004", product: "Mechanical Keyboard", version: "v1.0", components: "12", status: "Draft" },
      { id: "BOM-005", product: "Branded Notebook", version: "v2.0", components: "8", status: "Active" },
    ]}
  />
);

const ReportsScreen = () => (
  <PlaceholderScreen
    title="Reports"
    module="Analytics"
    icon={FileBarChart}
    description="Generate and view business analytics reports."
    stats={[
      { label: "Total Reports", value: "36" },
      { label: "Scheduled", value: "12" },
      { label: "This Month", value: "8" },
      { label: "Shared", value: "15" },
    ]}
    columns={[
      { key: "id", label: "Report" },
      { key: "name", label: "Name" },
      { key: "category", label: "Category" },
      { key: "lastRun", label: "Last Run" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "RPT-001", name: "Monthly Sales Summary", category: "Sales", lastRun: "2025-06-30", status: "Completed" },
      { id: "RPT-002", name: "Expense Breakdown", category: "Finance", lastRun: "2025-06-29", status: "Completed" },
      { id: "RPT-003", name: "Inventory Valuation", category: "Inventory", lastRun: "2025-06-28", status: "Completed" },
      { id: "RPT-004", name: "Employee Performance", category: "HR", lastRun: "2025-06-25", status: "Pending" },
      { id: "RPT-005", name: "Customer Acquisition", category: "CRM", lastRun: "2025-06-30", status: "Completed" },
    ]}
  />
);

const DashboardsScreen = () => (
  <PlaceholderScreen
    title="Dashboards"
    module="Analytics"
    icon={BarChart3}
    description="Custom dashboards with real-time business insights."
    stats={[
      { label: "Dashboards", value: "8" },
      { label: "Widgets", value: "64" },
      { label: "Shared", value: "5" },
      { label: "Favorites", value: "3" },
    ]}
    columns={[
      { key: "id", label: "Dashboard" },
      { key: "name", label: "Name" },
      { key: "widgets", label: "Widgets", align: "right" },
      { key: "owner", label: "Owner" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "DB-001", name: "Sales Overview", widgets: "12", owner: "Admin", status: "Active" },
      { id: "DB-002", name: "Finance Summary", widgets: "8", owner: "Finance", status: "Active" },
      { id: "DB-003", name: "HR Analytics", widgets: "6", owner: "HR", status: "Active" },
      { id: "DB-004", name: "Production Tracker", widgets: "10", owner: "Manufacturing", status: "Active" },
      { id: "DB-005", name: "Customer Insights", widgets: "9", owner: "CRM", status: "Pending" },
    ]}
  />
);

const ProductsScreen = () => (
  <PlaceholderScreen
    title="Products"
    module="System"
    icon={Package}
    description="Manage your product catalog and pricing."
    stats={[
      { label: "Total Products", value: "156" },
      { label: "Active", value: "128" },
      { label: "Draft", value: "18" },
      { label: "Discontinued", value: "10" },
    ]}
    columns={[
      { key: "sku", label: "SKU" },
      { key: "name", label: "Product" },
      { key: "category", label: "Category" },
      { key: "price", label: "Price", align: "right" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { sku: "SKU-001", name: "Docking Station v1", category: "Hardware", price: "\u20b912,500", status: "Active" },
      { sku: "SKU-002", name: "USB-C Cable 2m", category: "Accessories", price: "\u20b9450", status: "Active" },
      { sku: "SKU-003", name: "27\" Monitor", category: "Displays", price: "\u20b932,000", status: "Active" },
      { sku: "SKU-004", name: "Mechanical Keyboard", category: "Peripherals", price: "\u20b96,800", status: "Active" },
      { sku: "SKU-005", name: "Branded Notebook", category: "Stationery", price: "\u20b9180", status: "Active" },
    ]}
  />
);

const UsersScreen = () => (
  <PlaceholderScreen
    title="Users"
    module="System"
    icon={ShieldCheck}
    description="Manage user accounts, roles, and permissions."
    stats={[
      { label: "Total Users", value: "48" },
      { label: "Active", value: "42" },
      { label: "Admins", value: "4" },
      { label: "Pending", value: "2" },
    ]}
    columns={[
      { key: "id", label: "User" },
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "role", label: "Role" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "USR-001", name: "Super Admin", email: "superadmin@sasha-erp.local", role: "Super Admin", status: "Active" },
      { id: "USR-002", name: "Admin User", email: "admin@sasha-erp.local", role: "Admin", status: "Active" },
      { id: "USR-003", name: "Manager User", email: "manager@sasha-erp.local", role: "Manager", status: "Active" },
      { id: "USR-004", name: "Employee User", email: "employee@sasha-erp.local", role: "Employee", status: "Active" },
      { id: "USR-005", name: "New Hire", email: "newhire@sasha-erp.local", role: "Employee", status: "Pending" },
    ]}
  />
);

const AuditLogScreen = () => (
  <PlaceholderScreen
    title="Audit Log"
    module="System"
    icon={History}
    description="Complete audit trail of all system actions."
    stats={[
      { label: "Today", value: "234" },
      { label: "This Week", value: "1,847" },
      { label: "Critical", value: "3" },
      { label: "Users Active", value: "18" },
    ]}
    columns={[
      { key: "timestamp", label: "Timestamp" },
      { key: "user", label: "User" },
      { key: "action", label: "Action" },
      { key: "module", label: "Module" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { timestamp: "2025-06-30 09:15", user: "Admin", action: "Created Invoice INV-001", module: "Sales", status: "Completed" },
      { timestamp: "2025-06-30 09:30", user: "Manager", action: "Approved Leave LV-003", module: "HR", status: "Completed" },
      { timestamp: "2025-06-30 10:00", user: "Admin", action: "Updated Product SKU-002", module: "Inventory", status: "Completed" },
      { timestamp: "2025-06-30 10:45", user: "Super Admin", action: "Created Work Order WO-005", module: "Manufacturing", status: "Completed" },
      { timestamp: "2025-06-30 11:30", user: "Employee", action: "Submitted Expense EX-009", module: "Finance", status: "Pending" },
    ]}
  />
);

const adminScreens: Record<string, React.ComponentType> = {
  "admin-dashboard": AdminDashboard,
  "daily-sales": DailySalesScreen,
  "cash-sales": CashSalesScreen,
  "credit-sales": CreditSalesScreen,
  "invoices": InvoicesScreen,
  "purchase-expenses": PurchaseExpensesScreen,
  "cash-in-hand": CashInHandScreen,
  "credit-collection": CreditCollectionScreen,
  leads: LeadsScreen,
  contacts: ContactsScreen,
  accounts: AccountsScreen,
  deals: DealsScreen,
  activities: ActivitiesScreen,
  campaigns: CampaignsScreen,
  "work-orders": WorkOrdersScreen,
  bom: BomScreen,
  reports: ReportsScreen,
  dashboards: DashboardsScreen,
  products: ProductsScreen,
  users: UsersScreen,
  "audit-log": AuditLogScreen,
  settings: SettingsScreen,
};

export default function AdminPortal() {
  const router = useRouter();
  const { activeScreen, userRole, isAuthenticated, authChecked, refreshSession } = useERPStore();

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (authChecked && !isAuthenticated) router.replace("/login");
    if (authChecked && isAuthenticated && userRole !== "admin") {
      router.replace(userRole === "superadmin" ? "/admin" : userRole === "manager" ? "/user" : "/employee");
    }
  }, [authChecked, isAuthenticated, userRole, router]);

  if (!authChecked || !isAuthenticated || userRole !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background font-mono text-xs uppercase tracking-widest text-muted-foreground">
        [ authenticating… ]
      </div>
    );
  }

  const ActiveScreen = adminScreens[activeScreen] || AdminDashboard;

  return (
    <ShellProvider>
      <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
        <TopBar />
        <div className="flex-1 flex overflow-hidden">
          <ManagerSidebar />
          <main className="flex-1 overflow-y-auto bg-muted/20">
            <div className="p-6 max-w-[1600px] mx-auto relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen}
                  initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                  transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                >
                  <ActiveScreen />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
          <RightPanel />
        </div>
        <StatusBar />
      </div>
    </ShellProvider>
  );
}
