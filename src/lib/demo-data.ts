export type Lead = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  source: string;
  status: "New" | "Contacted" | "Qualified" | "Unqualified";
  owner: string;
  created: string;
};

export type Contact = {
  id: string;
  name: string;
  title: string;
  account: string;
  email: string;
  phone: string;
  owner: string;
};

export type Account = {
  id: string;
  name: string;
  industry: string;
  type: string;
  revenue: string;
  employees: number;
  city: string;
};

export type Deal = {
  id: string;
  name: string;
  account: string;
  amount: string;
  stage: "Qualification" | "Needs Analysis" | "Proposal" | "Negotiation" | "Closed Won" | "Closed Lost";
  closing: string;
  owner: string;
};

export type Activity = {
  id: string;
  subject: string;
  type: "Call" | "Meeting" | "Email" | "Task";
  related: string;
  due: string;
  status: "Open" | "Completed";
  owner: string;
};

export type Report = {
  id: string;
  name: string;
  folder: string;
  module: string;
  lastRun: string;
  schedule: string;
};

export type DashboardItem = {
  id: string;
  name: string;
  owner: string;
  components: number;
  lastViewed: string;
  shared: string;
};

export type Campaign = {
  id: string;
  name: string;
  type: string;
  status: "Planned" | "Active" | "Completed";
  startDate: string;
  budget: string;
  responses: number;
};

export type Product = {
  id: string;
  code: string;
  name: string;
  category: string;
  unitPrice: string;
  stock: number;
  status: "Active" | "Discontinued";
};

export const LEADS: Lead[] = [
  { id: "L-001", name: "Arjun Mehta", company: "Lotus Logistics", email: "arjun@lotus.in", phone: "+91 98201 11122", source: "Web", status: "New", owner: "Priya Sharma", created: "2026-06-22" },
  { id: "L-002", name: "Sneha Iyer", company: "Indigo Foods", email: "sneha@indigo.co", phone: "+91 99876 54321", source: "Referral", status: "Contacted", owner: "Ravi Kumar", created: "2026-06-21" },
  { id: "L-003", name: "Karan Bose", company: "Saffron Retail", email: "karan@saffron.in", phone: "+91 98765 12345", source: "Event", status: "Qualified", owner: "Anika Patel", created: "2026-06-20" },
  { id: "L-004", name: "Maya Reddy", company: "Orbit Labs", email: "maya@orbit.dev", phone: "+91 90011 22334", source: "Cold", status: "New", owner: "Vikram Singh", created: "2026-06-19" },
  { id: "L-005", name: "Dev Krishnan", company: "Coral Health", email: "dev@coralhealth.com", phone: "+91 90123 45678", source: "Web", status: "Contacted", owner: "Priya Sharma", created: "2026-06-18" },
  { id: "L-006", name: "Riya Kapoor", company: "Zenith Ed", email: "riya@zenith.edu", phone: "+91 88990 11223", source: "LinkedIn", status: "Qualified", owner: "Ravi Kumar", created: "2026-06-18" },
  { id: "L-007", name: "Aman Joshi", company: "Vertex Print", email: "aman@vertex.in", phone: "+91 91234 56789", source: "Referral", status: "Unqualified", owner: "Anika Patel", created: "2026-06-17" },
  { id: "L-008", name: "Pooja Nair", company: "Bluewave Cloud", email: "pooja@bluewave.io", phone: "+91 90909 80808", source: "Web", status: "New", owner: "Vikram Singh", created: "2026-06-16" },
];

export const CONTACTS: Contact[] = [
  { id: "C-001", name: "Anil Verma", title: "CTO", account: "Acme Corp", email: "anil@acme.com", phone: "+91 98201 00001", owner: "Priya Sharma" },
  { id: "C-002", name: "Neha Bhat", title: "Procurement Head", account: "Globex Inc", email: "neha@globex.com", phone: "+91 98201 00002", owner: "Ravi Kumar" },
  { id: "C-003", name: "Sandeep Rao", title: "VP Sales", account: "Initech", email: "sandeep@initech.io", phone: "+91 98201 00003", owner: "Anika Patel" },
  { id: "C-004", name: "Tara Sinha", title: "Founder", account: "Stark Industries", email: "tara@stark.in", phone: "+91 98201 00004", owner: "Vikram Singh" },
  { id: "C-005", name: "Rajesh Pillai", title: "Director", account: "Wayne Enterprises", email: "rajesh@wayne.in", phone: "+91 98201 00005", owner: "Priya Sharma" },
  { id: "C-006", name: "Kavita Menon", title: "CFO", account: "Umbrella Co", email: "kavita@umbrella.in", phone: "+91 98201 00006", owner: "Ravi Kumar" },
];

export const ACCOUNTS: Account[] = [
  { id: "A-001", name: "Acme Corp", industry: "Manufacturing", type: "Customer", revenue: "₹120 Cr", employees: 850, city: "Pune" },
  { id: "A-002", name: "Globex Inc", industry: "Technology", type: "Customer", revenue: "₹240 Cr", employees: 1200, city: "Bengaluru" },
  { id: "A-003", name: "Initech", industry: "Software", type: "Prospect", revenue: "₹40 Cr", employees: 220, city: "Hyderabad" },
  { id: "A-004", name: "Stark Industries", industry: "Defence", type: "Customer", revenue: "₹2,400 Cr", employees: 5400, city: "Mumbai" },
  { id: "A-005", name: "Wayne Enterprises", industry: "Conglomerate", type: "Customer", revenue: "₹3,800 Cr", employees: 7800, city: "Delhi" },
  { id: "A-006", name: "Umbrella Co", industry: "Pharma", type: "Prospect", revenue: "₹190 Cr", employees: 980, city: "Chennai" },
];

export const DEALS: Deal[] = [
  { id: "D-001", name: "Acme · Enterprise rollout", account: "Acme Corp", amount: "₹3.2L", stage: "Negotiation", closing: "2026-06-28", owner: "Priya Sharma" },
  { id: "D-002", name: "Globex · Annual renewal", account: "Globex Inc", amount: "₹1.8L", stage: "Proposal", closing: "2026-07-05", owner: "Ravi Kumar" },
  { id: "D-003", name: "Initech · Pilot program", account: "Initech", amount: "₹95K", stage: "Qualification", closing: "2026-07-12", owner: "Anika Patel" },
  { id: "D-004", name: "Stark · Hardware bundle", account: "Stark Industries", amount: "₹6.4L", stage: "Needs Analysis", closing: "2026-07-15", owner: "Vikram Singh" },
  { id: "D-005", name: "Wayne · Platform upsell", account: "Wayne Enterprises", amount: "₹2.1L", stage: "Closed Won", closing: "2026-06-20", owner: "Priya Sharma" },
  { id: "D-006", name: "Umbrella · POC", account: "Umbrella Co", amount: "₹55K", stage: "Qualification", closing: "2026-07-20", owner: "Ravi Kumar" },
  { id: "D-007", name: "Acme · Training services", account: "Acme Corp", amount: "₹78K", stage: "Proposal", closing: "2026-06-30", owner: "Anika Patel" },
  { id: "D-008", name: "Globex · Add-on modules", account: "Globex Inc", amount: "₹1.2L", stage: "Negotiation", closing: "2026-07-02", owner: "Vikram Singh" },
];

export const ACTIVITIES: Activity[] = [
  { id: "AC-001", subject: "Discovery call with Acme", type: "Call", related: "Acme Corp", due: "2026-06-25 10:30", status: "Open", owner: "Priya Sharma" },
  { id: "AC-002", subject: "Demo for Globex", type: "Meeting", related: "Globex Inc", due: "2026-06-25 13:00", status: "Open", owner: "Ravi Kumar" },
  { id: "AC-003", subject: "Send proposal to Initech", type: "Email", related: "Initech", due: "2026-06-25 15:15", status: "Open", owner: "Anika Patel" },
  { id: "AC-004", subject: "Quarterly check-in", type: "Call", related: "Stark Industries", due: "2026-06-25 17:00", status: "Open", owner: "Vikram Singh" },
  { id: "AC-005", subject: "Follow-up email", type: "Email", related: "Wayne Enterprises", due: "2026-06-24 11:00", status: "Completed", owner: "Priya Sharma" },
  { id: "AC-006", subject: "Renewal contract review", type: "Task", related: "Umbrella Co", due: "2026-06-26 09:00", status: "Open", owner: "Ravi Kumar" },
];

export const REPORTS: Report[] = [
  { id: "R-001", name: "Pipeline by Stage", folder: "Sales", module: "Deals", lastRun: "2026-06-24", schedule: "Daily" },
  { id: "R-002", name: "Lead Source ROI", folder: "Marketing", module: "Leads", lastRun: "2026-06-23", schedule: "Weekly" },
  { id: "R-003", name: "Activity by Rep", folder: "Sales", module: "Activities", lastRun: "2026-06-25", schedule: "Daily" },
  { id: "R-004", name: "Account Health Score", folder: "CS", module: "Accounts", lastRun: "2026-06-22", schedule: "Weekly" },
  { id: "R-005", name: "Quarterly Forecast", folder: "Sales", module: "Deals", lastRun: "2026-06-20", schedule: "Monthly" },
];

export const DASHBOARDS: DashboardItem[] = [
  { id: "DB-001", name: "Sales Overview", owner: "Priya Sharma", components: 8, lastViewed: "2026-06-25", shared: "All users" },
  { id: "DB-002", name: "Marketing Funnel", owner: "Anika Patel", components: 6, lastViewed: "2026-06-24", shared: "Marketing team" },
  { id: "DB-003", name: "Customer Success", owner: "Vikram Singh", components: 10, lastViewed: "2026-06-25", shared: "CS team" },
  { id: "DB-004", name: "Executive Summary", owner: "Ravi Kumar", components: 12, lastViewed: "2026-06-23", shared: "Leadership" },
];

export const CAMPAIGNS: Campaign[] = [
  { id: "CM-001", name: "Q3 Webinar Series", type: "Webinar", status: "Active", startDate: "2026-06-15", budget: "₹2.5L", responses: 412 },
  { id: "CM-002", name: "Product Launch — NEXUS", type: "Multi-channel", status: "Planned", startDate: "2026-07-10", budget: "₹8L", responses: 0 },
  { id: "CM-003", name: "LinkedIn Outreach", type: "Social", status: "Active", startDate: "2026-06-01", budget: "₹80K", responses: 187 },
  { id: "CM-004", name: "Spring Conference Booth", type: "Event", status: "Completed", startDate: "2026-04-12", budget: "₹4.2L", responses: 624 },
  { id: "CM-005", name: "Newsletter Refresh", type: "Email", status: "Active", startDate: "2026-06-05", budget: "₹40K", responses: 1248 },
];

export type Invoice = { id: string; number: string; customer: string; amount: string; issued: string; due: string; status: "Draft" | "Sent" | "Paid" | "Overdue" };
export type Quotation = { id: string; number: string; customer: string; amount: string; validUntil: string; status: "Draft" | "Sent" | "Accepted" | "Rejected" };
export type SalesOrder = { id: string; number: string; customer: string; amount: string; orderDate: string; status: "Pending" | "Confirmed" | "Shipped" | "Delivered" };
export type Payment = { id: string; ref: string; party: string; method: string; date: string; amount: string; status: "Paid" | "Pending" | "Failed" };
export type Expense = { id: string; ref: string; category: string; vendor: string; date: string; amount: string; status: "Pending" | "Approved" | "Reimbursed" };
export type TaxReturn = { id: string; period: string; type: string; due: string; amount: string; status: "Draft" | "Filed" | "Overdue" };
export type StockItem = { id: string; sku: string; name: string; warehouse: string; onHand: number; reorder: number; status: "OK" | "Low" | "Out" };
export type Warehouse = { id: string; code: string; name: string; city: string; capacity: number; utilization: string };
export type StockAlert = { id: string; sku: string; name: string; warehouse: string; onHand: number; reorder: number; severity: "Low" | "Critical" };
export type Vendor = { id: string; name: string; category: string; rating: number; city: string; status: "Active" | "On hold" | "Blocked" };
export type PurchaseOrder = { id: string; number: string; vendor: string; amount: string; created: string; status: "Draft" | "Sent" | "Received" | "Closed" };
export type Employee = { id: string; empNo: string; name: string; department: string; designation: string; joined: string; status: "Active" | "On leave" | "Resigned" };
export type Department = { id: string; code: string; name: string; head: string; headcount: number; budget: string };
export type LeaveReq = { id: string; ref: string; employee: string; type: string; from: string; to: string; days: number; status: "Pending" | "Approved" | "Rejected" };
export type Payroll = { id: string; period: string; employee: string; gross: string; deductions: string; net: string; status: "Draft" | "Processed" | "Paid" };
export type WorkOrder = { id: string; number: string; product: string; qty: number; due: string; status: "Planned" | "In Progress" | "Completed" };
export type BOM = { id: string; code: string; product: string; version: string; components: number; status: "Active" | "Draft" };
export type UserRow = { id: string; name: string; email: string; role: "Admin" | "Manager" | "User"; lastLogin: string; status: "Active" | "Invited" | "Suspended" };
export type AuditLog = { id: string; when: string; actor: string; action: string; target: string; ip: string };

export const INVOICES: Invoice[] = [
  { id: "IN-001", number: "INV-2026-091", customer: "Acme Corp", amount: "₹2,84,500", issued: "2026-06-14", due: "2026-06-28", status: "Sent" },
  { id: "IN-002", number: "INV-2026-090", customer: "Globex Inc", amount: "₹1,18,200", issued: "2026-06-12", due: "2026-06-26", status: "Paid" },
  { id: "IN-003", number: "INV-2026-089", customer: "Initech", amount: "₹54,000", issued: "2026-05-30", due: "2026-06-13", status: "Overdue" },
  { id: "IN-004", number: "INV-2026-088", customer: "Stark Industries", amount: "₹6,23,000", issued: "2026-06-18", due: "2026-07-02", status: "Sent" },
  { id: "IN-005", number: "INV-2026-087", customer: "Wayne Enterprises", amount: "₹87,500", issued: "2026-06-20", due: "2026-07-04", status: "Draft" },
  { id: "IN-006", number: "INV-2026-086", customer: "Umbrella Co", amount: "₹1,50,000", issued: "2026-06-09", due: "2026-06-23", status: "Paid" },
];

export const QUOTATIONS: Quotation[] = [
  { id: "Q-001", number: "QT-2026-044", customer: "Lotus Logistics", amount: "₹3,40,000", validUntil: "2026-07-10", status: "Sent" },
  { id: "Q-002", number: "QT-2026-043", customer: "Indigo Foods", amount: "₹95,000", validUntil: "2026-07-05", status: "Accepted" },
  { id: "Q-003", number: "QT-2026-042", customer: "Saffron Retail", amount: "₹2,10,000", validUntil: "2026-06-30", status: "Draft" },
  { id: "Q-004", number: "QT-2026-041", customer: "Orbit Labs", amount: "₹1,28,500", validUntil: "2026-07-15", status: "Sent" },
  { id: "Q-005", number: "QT-2026-040", customer: "Coral Health", amount: "₹66,000", validUntil: "2026-06-25", status: "Rejected" },
];

export const SALES_ORDERS: SalesOrder[] = [
  { id: "SO-001", number: "SO-2026-122", customer: "Acme Corp", amount: "₹2,84,500", orderDate: "2026-06-22", status: "Confirmed" },
  { id: "SO-002", number: "SO-2026-121", customer: "Globex Inc", amount: "₹1,18,200", orderDate: "2026-06-20", status: "Shipped" },
  { id: "SO-003", number: "SO-2026-120", customer: "Initech", amount: "₹54,000", orderDate: "2026-06-18", status: "Delivered" },
  { id: "SO-004", number: "SO-2026-119", customer: "Stark Industries", amount: "₹6,23,000", orderDate: "2026-06-17", status: "Pending" },
  { id: "SO-005", number: "SO-2026-118", customer: "Wayne Enterprises", amount: "₹87,500", orderDate: "2026-06-15", status: "Confirmed" },
];

export const PAYMENTS: Payment[] = [
  { id: "PY-001", ref: "PAY-2026-091", party: "Acme Corp", method: "ACH", date: "2026-06-23", amount: "₹2,45,000", status: "Paid" },
  { id: "PY-002", ref: "PAY-2026-090", party: "Globex Inc", method: "Wire", date: "2026-06-22", amount: "₹1,82,000", status: "Paid" },
  { id: "PY-003", ref: "PAY-2026-089", party: "Initech", method: "Card", date: "2026-06-21", amount: "₹54,000", status: "Pending" },
  { id: "PY-004", ref: "PAY-2026-088", party: "Stark Industries", method: "ACH", date: "2026-06-20", amount: "₹6,23,000", status: "Paid" },
  { id: "PY-005", ref: "PAY-2026-087", party: "Wayne Enterprises", method: "Cheque", date: "2026-06-19", amount: "₹87,500", status: "Failed" },
];

export const EXPENSES: Expense[] = [
  { id: "EX-001", ref: "EXP-2026-031", category: "Travel", vendor: "MakeMyTrip", date: "2026-06-22", amount: "₹48,920", status: "Approved" },
  { id: "EX-002", ref: "EXP-2026-030", category: "Software", vendor: "AWS", date: "2026-06-20", amount: "₹2,18,500", status: "Reimbursed" },
  { id: "EX-003", ref: "EXP-2026-029", category: "Office", vendor: "Amazon Business", date: "2026-06-18", amount: "₹12,400", status: "Pending" },
  { id: "EX-004", ref: "EXP-2026-028", category: "Marketing", vendor: "Google Ads", date: "2026-06-15", amount: "₹1,52,000", status: "Approved" },
  { id: "EX-005", ref: "EXP-2026-027", category: "Travel", vendor: "Uber Business", date: "2026-06-14", amount: "₹8,200", status: "Reimbursed" },
];

export const TAX_RETURNS: TaxReturn[] = [
  { id: "TR-001", period: "May 2026", type: "GSTR-1", due: "2026-06-11", amount: "₹4,82,000", status: "Filed" },
  { id: "TR-002", period: "May 2026", type: "GSTR-3B", due: "2026-06-20", amount: "₹3,21,500", status: "Filed" },
  { id: "TR-003", period: "Jun 2026", type: "GSTR-1", due: "2026-07-11", amount: "₹5,02,000", status: "Draft" },
  { id: "TR-004", period: "Apr 2026", type: "TDS-26Q", due: "2026-05-31", amount: "₹1,18,000", status: "Overdue" },
];

export const STOCK: StockItem[] = [
  { id: "ST-001", sku: "NEX-PRO", name: "Nexus Pro License", warehouse: "WH-DEL", onHand: 245, reorder: 50, status: "OK" },
  { id: "ST-002", sku: "NEX-ENT", name: "Nexus Enterprise License", warehouse: "WH-DEL", onHand: 38, reorder: 25, status: "OK" },
  { id: "ST-003", sku: "HW-DOCK01", name: "Docking Station v1", warehouse: "WH-MUM", onHand: 18, reorder: 20, status: "Low" },
  { id: "ST-004", sku: "HW-CAB-USB", name: "USB-C Cable 2m", warehouse: "WH-BLR", onHand: 0, reorder: 100, status: "Out" },
  { id: "ST-005", sku: "ACC-MAT", name: "Branded Notebook", warehouse: "WH-DEL", onHand: 540, reorder: 100, status: "OK" },
  { id: "ST-006", sku: "HW-MON27", name: '27" Monitor', warehouse: "WH-MUM", onHand: 8, reorder: 10, status: "Low" },
];

export const WAREHOUSES: Warehouse[] = [
  { id: "W-001", code: "WH-DEL", name: "Delhi Central", city: "Delhi", capacity: 12000, utilization: "78%" },
  { id: "W-002", code: "WH-MUM", name: "Mumbai West", city: "Mumbai", capacity: 9500, utilization: "64%" },
  { id: "W-003", code: "WH-BLR", name: "Bengaluru South", city: "Bengaluru", capacity: 7800, utilization: "82%" },
  { id: "W-004", code: "WH-CHN", name: "Chennai Port", city: "Chennai", capacity: 6200, utilization: "41%" },
];

export const STOCK_ALERTS: StockAlert[] = [
  { id: "SA-001", sku: "HW-DOCK01", name: "Docking Station v1", warehouse: "WH-MUM", onHand: 18, reorder: 20, severity: "Low" },
  { id: "SA-002", sku: "HW-CAB-USB", name: "USB-C Cable 2m", warehouse: "WH-BLR", onHand: 0, reorder: 100, severity: "Critical" },
  { id: "SA-003", sku: "HW-MON27", name: '27" Monitor', warehouse: "WH-MUM", onHand: 8, reorder: 10, severity: "Low" },
];

export const VENDORS: Vendor[] = [
  { id: "V-001", name: "Sigma Components", category: "Electronics", rating: 4.6, city: "Bengaluru", status: "Active" },
  { id: "V-002", name: "Orion Logistics", category: "Logistics", rating: 4.2, city: "Mumbai", status: "Active" },
  { id: "V-003", name: "Aurora Print House", category: "Stationery", rating: 3.8, city: "Pune", status: "On hold" },
  { id: "V-004", name: "Helix Hardware", category: "Hardware", rating: 4.8, city: "Chennai", status: "Active" },
  { id: "V-005", name: "Nimbus Cloud", category: "Cloud Services", rating: 4.4, city: "Hyderabad", status: "Active" },
];

export const PURCHASE_ORDERS: PurchaseOrder[] = [
  { id: "PO-001", number: "PO-2026-211", vendor: "Sigma Components", amount: "₹4,28,000", created: "2026-06-23", status: "Sent" },
  { id: "PO-002", number: "PO-2026-210", vendor: "Helix Hardware", amount: "₹1,84,500", created: "2026-06-21", status: "Received" },
  { id: "PO-003", number: "PO-2026-209", vendor: "Nimbus Cloud", amount: "₹3,12,000", created: "2026-06-20", status: "Closed" },
  { id: "PO-004", number: "PO-2026-208", vendor: "Orion Logistics", amount: "₹62,000", created: "2026-06-18", status: "Draft" },
];

export const EMPLOYEES: Employee[] = [
  { id: "E-006", empNo: "EMP-1006", name: "Karan Bose", department: "Operations", designation: "Operations Manager", joined: "2020-03-05", status: "Active" },
  { id: "E-004", empNo: "EMP-1004", name: "Vikram Singh", department: "Engineering", designation: "Senior Engineer", joined: "2021-11-10", status: "On leave" },
  { id: "E-002", empNo: "EMP-1002", name: "Ravi Kumar", department: "Sales", designation: "Account Manager", joined: "2022-09-01", status: "Active" },
  { id: "E-001", empNo: "EMP-1001", name: "Priya Sharma", department: "Sales", designation: "Sr. Account Executive", joined: "2023-04-15", status: "Active" },
  { id: "E-005", empNo: "EMP-1005", name: "Sneha Iyer", department: "Finance", designation: "Financial Analyst", joined: "2023-06-22", status: "Active" },
  { id: "E-003", empNo: "EMP-1003", name: "Anika Patel", department: "Marketing", designation: "Content Lead", joined: "2024-01-20", status: "Active" },
];

export const DEPARTMENTS: Department[] = [
  { id: "D-001", code: "SLS", name: "Sales", head: "Ravi Kumar", headcount: 24, budget: "₹1.8 Cr" },
  { id: "D-002", code: "MKT", name: "Marketing", head: "Anika Patel", headcount: 12, budget: "₹95 L" },
  { id: "D-003", code: "ENG", name: "Engineering", head: "Vikram Singh", headcount: 48, budget: "₹4.2 Cr" },
  { id: "D-004", code: "FIN", name: "Finance", head: "Sneha Iyer", headcount: 8, budget: "₹62 L" },
  { id: "D-005", code: "OPS", name: "Operations", head: "Karan Bose", headcount: 16, budget: "₹1.1 Cr" },
];

export const LEAVE_REQUESTS: LeaveReq[] = [
  { id: "L-001", ref: "LV-A1B2", employee: "Priya Sharma", type: "Sick", from: "2026-06-26", to: "2026-06-27", days: 2, status: "Approved" },
  { id: "L-002", ref: "LV-A1B3", employee: "Vikram Singh", type: "Annual", from: "2026-06-20", to: "2026-07-05", days: 16, status: "Approved" },
  { id: "L-003", ref: "LV-A1B4", employee: "Anika Patel", type: "Casual", from: "2026-07-01", to: "2026-07-01", days: 1, status: "Pending" },
  { id: "L-004", ref: "LV-A1B5", employee: "Ravi Kumar", type: "Annual", from: "2026-07-10", to: "2026-07-15", days: 6, status: "Pending" },
  { id: "L-005", ref: "LV-A1B6", employee: "Karan Bose", type: "Casual", from: "2026-06-24", to: "2026-06-24", days: 1, status: "Rejected" },
];

export const PAYROLL: Payroll[] = [
  { id: "P-001", period: "Jun 2026", employee: "Priya Sharma", gross: "₹1,42,000", deductions: "₹18,400", net: "₹1,23,600", status: "Processed" },
  { id: "P-002", period: "Jun 2026", employee: "Ravi Kumar", gross: "₹1,68,000", deductions: "₹21,800", net: "₹1,46,200", status: "Processed" },
  { id: "P-003", period: "Jun 2026", employee: "Vikram Singh", gross: "₹2,40,000", deductions: "₹32,800", net: "₹2,07,200", status: "Draft" },
  { id: "P-004", period: "May 2026", employee: "Priya Sharma", gross: "₹1,42,000", deductions: "₹18,400", net: "₹1,23,600", status: "Paid" },
  { id: "P-005", period: "May 2026", employee: "Anika Patel", gross: "₹1,18,000", deductions: "₹14,200", net: "₹1,03,800", status: "Paid" },
];

export const WORK_ORDERS: WorkOrder[] = [
  { id: "WO-001", number: "WO-2026-051", product: "Docking Station v1", qty: 200, due: "2026-07-10", status: "In Progress" },
  { id: "WO-002", number: "WO-2026-050", product: "USB-C Cable 2m", qty: 1500, due: "2026-06-28", status: "Planned" },
  { id: "WO-003", number: "WO-2026-049", product: '27" Monitor', qty: 50, due: "2026-07-20", status: "In Progress" },
  { id: "WO-004", number: "WO-2026-048", product: "Branded Notebook", qty: 1000, due: "2026-06-22", status: "Completed" },
];

export const BOMS: BOM[] = [
  { id: "B-001", code: "BOM-DOCK01-v2", product: "Docking Station v1", version: "v2.1", components: 18, status: "Active" },
  { id: "B-002", code: "BOM-MON27-v1", product: '27" Monitor', version: "v1.4", components: 32, status: "Active" },
  { id: "B-003", code: "BOM-CAB-USB-v3", product: "USB-C Cable 2m", version: "v3.0", components: 6, status: "Active" },
  { id: "B-004", code: "BOM-DOCK02-v1", product: "Docking Station v2", version: "v1.0", components: 22, status: "Draft" },
];

export const USERS: UserRow[] = [
  { id: "U-001", name: "Admin User", email: "admin@sasha-erp.local", role: "Admin", lastLogin: "2026-06-26 09:14", status: "Active" },
  { id: "U-002", name: "Priya Sharma", email: "priya@sasha-erp.local", role: "Manager", lastLogin: "2026-06-26 08:42", status: "Active" },
  { id: "U-003", name: "Ravi Kumar", email: "ravi@sasha-erp.local", role: "Manager", lastLogin: "2026-06-25 17:30", status: "Active" },
  { id: "U-004", name: "Anika Patel", email: "anika@sasha-erp.local", role: "User", lastLogin: "2026-06-25 11:22", status: "Active" },
  { id: "U-005", name: "Vikram Singh", email: "vikram@sasha-erp.local", role: "User", lastLogin: "2026-06-12 14:08", status: "Suspended" },
  { id: "U-006", name: "New Hire", email: "newhire@sasha-erp.local", role: "User", lastLogin: "—", status: "Invited" },
];

export const AUDIT_LOG: AuditLog[] = [
  { id: "AL-001", when: "2026-06-26 09:14", actor: "admin@sasha-erp.local", action: "user.login", target: "session", ip: "10.0.4.21" },
  { id: "AL-002", when: "2026-06-26 09:11", actor: "ravi@sasha-erp.local", action: "deal.update", target: "D-001 Acme · Enterprise rollout", ip: "10.0.6.18" },
  { id: "AL-003", when: "2026-06-26 08:56", actor: "priya@sasha-erp.local", action: "invoice.send", target: "INV-2026-091", ip: "10.0.6.42" },
  { id: "AL-004", when: "2026-06-25 22:08", actor: "system", action: "backup.complete", target: "db nightly", ip: "—" },
  { id: "AL-005", when: "2026-06-25 17:30", actor: "vikram@sasha-erp.local", action: "user.suspend", target: "U-005", ip: "10.0.6.91" },
  { id: "AL-006", when: "2026-06-25 11:22", actor: "anika@sasha-erp.local", action: "campaign.create", target: "CM-002 Product Launch", ip: "10.0.6.55" },
];

export const PRODUCTS: Product[] = [
  { id: "P-001", code: "NEX-PRO", name: "Nexus Pro Plan", category: "SaaS", unitPrice: "₹24,000/mo", stock: 999, status: "Active" },
  { id: "P-002", code: "NEX-ENT", name: "Nexus Enterprise", category: "SaaS", unitPrice: "₹85,000/mo", stock: 999, status: "Active" },
  { id: "P-003", code: "IMP-1Y", name: "Implementation Pack — 1yr", category: "Services", unitPrice: "₹3,50,000", stock: 50, status: "Active" },
  { id: "P-004", code: "TRN-PRM", name: "Premium Training", category: "Services", unitPrice: "₹78,000", stock: 30, status: "Active" },
  { id: "P-005", code: "SUP-24X7", name: "24×7 Support Add-on", category: "Support", unitPrice: "₹18,000/mo", stock: 999, status: "Active" },
  { id: "P-006", code: "NEX-LEG", name: "Nexus Legacy v1", category: "SaaS", unitPrice: "₹9,000/mo", stock: 0, status: "Discontinued" },
];
