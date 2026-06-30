"use client";

import {
  CheckSquare,
  CalendarDays,
  DollarSign,
  Clock,
  TrendingUp,
  AlertCircle,
  Receipt,
  CalendarCheck,
  Pencil,
  Video,
  Upload,
  MessageSquare,
  Megaphone,
  FileText,
  Plus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  userTasks,
  userLeaves,
  userActivityTimeline,
  teamAnnouncements,
  userWeeklyHours,
  userProjectDistribution,
} from "@/lib/erp-data";
import { useERPStore } from "@/lib/erp-store";
import { toast } from "sonner";

const weeklyHoursConfig = {
  hours: { label: "Hours Worked", color: "#f97316" },
} satisfies ChartConfig;

const projectConfig = {
  engineering: { label: "Engineering", color: "#f97316" },
  hr: { label: "HR", color: "#10b981" },
  finance: { label: "Finance", color: "#f59e0b" },
  other: { label: "Other", color: "#8b5cf6" },
} satisfies ChartConfig;

const priorityColorMap: Record<string, string> = {
  High: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Low: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
};

const taskStatusColorMap: Record<string, string> = {
  "In Progress": "bg-[#f97316]/10 text-[#f97316] dark:bg-[#f97316]/20 dark:text-[#60a5fa]",
  "To Do": "bg-muted text-muted-foreground",
  Overdue: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
};

const leaveStatusColor: Record<string, string> = {
  Approved: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Rejected: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const announcementPriorityColor: Record<string, string> = {
  high: "border-l-red-500",
  medium: "border-l-amber-500",
  low: "border-l-blue-500",
};

const iconMap: Record<string, React.ElementType> = {
  receipt: Receipt,
  calendar: CalendarCheck,
  check: CheckSquare,
  edit: Pencil,
  video: Video,
  upload: Upload,
  comment: MessageSquare,
};

export function UserDashboard() {
  const { setActiveScreen, setActiveModule } = useERPStore();

  const goTo = (screen: "my-tasks" | "my-leaves" | "my-payslips" | "team-chat", module: string) => {
    setActiveScreen(screen);
    setActiveModule(module);
  };

  const handleLogTime = () =>
    toast.success("Time logged", {
      description: "Today's hours have been recorded against your current project.",
    });

  const handleRequestLeave = () => goTo("my-leaves", "HR");
  const handleDownloadPayslip = () => goTo("my-payslips", "Finance");
  const handleSubmitExpense = () =>
    toast.info("Submit Expense", {
      description: "Expense submission is not yet available in this build.",
    });
  const handleViewAllTasks = () => goTo("my-tasks", "Workspace");
  const handleTimesheet = () =>
    toast.info("Timesheet", {
      description: "Weekly timesheet view is not yet available in this build.",
    });
  const handleAddTask = () =>
    toast.info("Add Task", {
      description: "Task creation modal is not yet available in this build.",
    });

  const totalTasks = userTasks.length;
  const inProgressTasks = userTasks.filter((t) => t.status === "In Progress").length;
  const overdueTasks = userTasks.filter((t) => t.status === "Overdue").length;
  const completedTasks = userTasks.filter((t) => t.status === "Completed").length;
  const leaveBalance = 18 - userLeaves.reduce((sum, l) => sum + l.days, 0);
  const totalWeekHours = userWeeklyHours.reduce((sum, d) => sum + d.hours, 0);

  return (
    <div className="space-y-5">
      {/* Welcome Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Good morning, John!</h1>
          <p className="text-xs text-muted-foreground">
            You have {inProgressTasks} tasks in progress and {overdueTasks} overdue items.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <Button onClick={handleLogTime} size="sm" className="h-8 text-xs gap-1.5 bg-brand text-brand-foreground hover:opacity-90">
            <Plus className="h-3.5 w-3.5" />
            Log Time
          </Button>
          <Button onClick={handleRequestLeave} size="sm" variant="outline" className="h-8 text-xs gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" />
            Request Leave
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground font-medium">My Tasks</p>
                <p className="text-2xl font-bold tracking-tight">{totalTasks}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-[#f97316]/10 flex items-center justify-center shrink-0">
                <CheckSquare className="h-5 w-5 text-[#f97316]" />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xs font-semibold text-[#f97316]">{inProgressTasks} in progress</span>
              <span className="text-xs text-muted-foreground">&middot; {overdueTasks} overdue</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground font-medium">Leave Balance</p>
                <p className="text-2xl font-bold tracking-tight">{leaveBalance} days</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                <CalendarDays className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-600">5 days used</span>
              <span className="text-xs text-muted-foreground">of 18 total</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground font-medium">This Week</p>
                <p className="text-2xl font-bold tracking-tight">{totalWeekHours}h</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <div className="flex-1">
                <Progress value={(totalWeekHours / 40) * 100} className="h-1.5 [&>div]:bg-amber-500" />
              </div>
              <span className="text-xs text-muted-foreground">{Math.round((totalWeekHours / 40) * 100)}%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground font-medium">Next Payslip</p>
                <p className="text-2xl font-bold tracking-tight">Jun 30</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center shrink-0">
                <DollarSign className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xs text-muted-foreground">19 days remaining</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Weekly Hours Chart */}
        <Card className="lg:col-span-2 rounded-lg border border-border bg-background">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Weekly Hours</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Your working hours this week
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={weeklyHoursConfig} className="h-[220px] w-full">
              <BarChart data={userWeeklyHours} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(v) => `${v}h`}
                  domain={[0, 10]}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="hours"
                  fill="#f97316"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Project Distribution */}
        <Card className="rounded-lg border border-border bg-background">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Project Split</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Time allocation this month
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={projectConfig} className="h-[220px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={userProjectDistribution}
                  cx="50%"
                  cy="45%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                  nameKey="name"
                  strokeWidth={2}
                  stroke="var(--color-background)"
                >
                  {userProjectDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="name" />} verticalAlign="bottom" />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tasks, Activity & Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* My Tasks */}
        <Card className="lg:col-span-1 rounded-lg border border-border bg-background">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">My Tasks</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  {totalTasks} tasks assigned
                </CardDescription>
              </div>
              <Button onClick={handleAddTask} size="sm" className="h-8 gap-1.5 text-xs bg-brand text-brand-foreground hover:opacity-90">
                <Plus className="h-3 w-3" />
                Add
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
              {userTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-3 rounded-lg border hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  <div className="mt-0.5">
                    <div className={`h-4 w-4 rounded border-2 flex items-center justify-center shrink-0 ${
                      task.status === "Completed"
                        ? "bg-emerald-500 border-emerald-500"
                        : task.status === "Overdue"
                        ? "border-red-400"
                        : "border-muted-foreground/30"
                    }`}>
                      {task.status === "Completed" && (
                        <svg className="h-2.5 w-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-medium truncate ${task.status === "Overdue" ? "text-red-600 dark:text-red-400" : ""}`}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                        {task.project}
                      </Badge>
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold ${priorityColorMap[task.priority]}`}>
                        {task.priority}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground mt-1">Due: {task.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity Timeline */}
        <Card className="lg:col-span-1 rounded-lg border border-border bg-background">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Your latest actions
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-0 max-h-[420px] overflow-y-auto">
              {userActivityTimeline.map((activity, index) => {
                const Icon = iconMap[activity.icon] || CheckSquare;
                return (
                  <div key={activity.id} className="flex gap-3 relative">
                    {/* Timeline Line */}
                    {index < userActivityTimeline.length - 1 && (
                      <div className="absolute left-[15px] top-8 bottom-0 w-px bg-border" />
                    )}
                    <div className="h-8 w-8 rounded-full bg-[#f97316]/10 flex items-center justify-center shrink-0 z-10">
                      <Icon className="h-3.5 w-3.5 text-[#f97316]" />
                    </div>
                    <div className="pb-5 min-w-0">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {activity.detail}
                      </p>
                      <p className="text-[11px] text-muted-foreground/60 mt-0.5">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Announcements & Leave */}
        <div className="space-y-4">
          {/* Team Announcements */}
          <Card className="rounded-lg border border-border bg-background">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <Megaphone className="h-4 w-4 text-[#f97316]" />
                  Announcements
                </CardTitle>
                <Badge variant="secondary" className="text-[10px]">
                  {teamAnnouncements.length} new
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              {teamAnnouncements.map((ann) => (
                <div
                  key={ann.id}
                  className={`p-3 rounded-lg border border-l-4 ${announcementPriorityColor[ann.priority]} hover:bg-muted/30 transition-colors cursor-pointer`}
                >
                  <h4 className="text-sm font-semibold">{ann.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {ann.message}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] text-muted-foreground">{ann.author}</span>
                    <span className="text-[10px] text-muted-foreground">{ann.date}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Leave Summary */}
          <Card className="rounded-lg border border-border bg-background">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[#f97316]" />
                Leave Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-lg bg-muted/50">
                  <p className="text-lg font-bold text-[#f97316]">{leaveBalance}</p>
                  <p className="text-[10px] text-muted-foreground">Remaining</p>
                </div>
                <div className="p-2 rounded-lg bg-muted/50">
                  <p className="text-lg font-bold text-emerald-600">5</p>
                  <p className="text-[10px] text-muted-foreground">Used</p>
                </div>
                <div className="p-2 rounded-lg bg-muted/50">
                  <p className="text-lg font-bold text-amber-600">1</p>
                  <p className="text-[10px] text-muted-foreground">Pending</p>
                </div>
              </div>
              <Separator />
              {userLeaves.map((leave, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-xs">{leave.type}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {leave.from} → {leave.to} ({leave.days}d)
                    </p>
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${leaveStatusColor[leave.status]}`}>
                    {leave.status}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Links */}
      <Card className="rounded-lg border border-border bg-background">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium mr-2">Quick Links:</span>
            <Button onClick={handleDownloadPayslip} variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <FileText className="h-3 w-3" />
              Download Payslip
            </Button>
            <Button onClick={handleRequestLeave} variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <CalendarDays className="h-3 w-3" />
              Request Leave
            </Button>
            <Button onClick={handleSubmitExpense} variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <Receipt className="h-3 w-3" />
              Submit Expense
            </Button>
            <Button onClick={handleViewAllTasks} variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <CheckSquare className="h-3 w-3" />
              View All Tasks
            </Button>
            <Button onClick={handleTimesheet} variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <Clock className="h-3 w-3" />
              Timesheet
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
