
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  Clock3,
  DollarSign,
  Users,
  MessageSquare,
  FileText,
  Package,
  ArrowUpRight,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

import {
  getAdminDashboard,
  AdminDashboardStatistics,
  AdminRecentOrder,
} from "@/services/adminService";

/* ============================================================
   DEFAULT STATISTICS
============================================================ */

const defaultStatistics: AdminDashboardStatistics = {
  totalOrders: 0,
  pendingOrders: 0,
  inProgressOrders: 0,
  completedOrders: 0,
  totalRevenue: 0,
  students: 0,
  unreadMessages: 0,
};

/* ============================================================
   CURRENCY FORMATTER
============================================================ */

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

/* ============================================================
   DATE FORMATTER
============================================================ */

function formatDate(date: string | null) {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/* ============================================================
   STATUS STYLING
============================================================ */

function getStatusClasses(status: string | null) {
  const normalized = String(status || "")
    .trim()
    .toLowerCase();

  switch (normalized) {
    case "pending":
      return "bg-orange-50 text-orange-700 ring-orange-200";

    case "in progress":
      return "bg-blue-50 text-blue-700 ring-blue-200";

    case "completed":
      return "bg-green-50 text-green-700 ring-green-200";

    case "cancelled":
    case "canceled":
      return "bg-red-50 text-red-700 ring-red-200";

    default:
      return "bg-slate-100 text-slate-600 ring-slate-200";
  }
}

/* ============================================================
   STATISTICS CARD
============================================================ */

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconBg,
  iconColor,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 break-words text-2xl font-extrabold tracking-tight text-slate-900">
            {value}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            {description}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg}`}
        >
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   QUICK ACTION CARD
============================================================ */

interface QuickActionProps {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
}

function QuickAction({
  title,
  description,
  href,
  icon: Icon,
}: QuickActionProps) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-blue-200 hover:bg-blue-50/50"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-100">
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">
          {title}
        </p>

        <p className="mt-1 truncate text-xs text-slate-500">
          {description}
        </p>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-blue-600" />
    </Link>
  );
}

/* ============================================================
   DASHBOARD PAGE
============================================================ */

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [statistics, setStatistics] =
    useState<AdminDashboardStatistics>(defaultStatistics);

  const [recentOrders, setRecentOrders] =
    useState<AdminRecentOrder[]>([]);

  /* ==========================================================
     LOAD DASHBOARD DATA
  ========================================================== */

  const loadDashboard = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(null);

      const response = await getAdminDashboard();

      setStatistics({
        ...defaultStatistics,
        ...response.statistics,
      });

      setRecentOrders(response.recentOrders || []);
    } catch (err: unknown) {
      console.error("Admin dashboard loading error:", err);

      const message =
        err instanceof Error
          ? err.message
          : "Unable to load dashboard information.";

      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  /* ==========================================================
     STATISTICS
  ========================================================== */

  const stats: StatCardProps[] = [
    {
      title: "Total Orders",
      value: statistics.totalOrders.toLocaleString(),
      description: "All orders received",
      icon: ShoppingCart,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Pending Orders",
      value: statistics.pendingOrders.toLocaleString(),
      description: "Awaiting attention",
      icon: Clock3,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      title: "Total Order Value",
      value: formatCurrency(statistics.totalRevenue),
      description: "Sum of order budgets",
      icon: DollarSign,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      title: "Students",
      value: statistics.students.toLocaleString(),
      description: "Registered customers",
      icon: Users,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  /* ==========================================================
     QUICK ACTIONS
  ========================================================== */

  const quickActions: QuickActionProps[] = [
    {
      title: "Manage Orders",
      description: "View and manage student orders",
      href: "/admin/orders",
      icon: Package,
    },
    {
      title: "Manage Users",
      description: "View students and administrators",
      href: "/admin/users",
      icon: Users,
    },
    {
      title: "Messages",
      description: "Review student conversations",
      href: "/admin/messages",
      icon: MessageSquare,
    },
    {
      title: "Notifications",
      description: "Review platform notifications",
      href: "/admin/notifications",
      icon: AlertCircle,
    },
  ];

  /* ==========================================================
     RENDER
  ========================================================== */

  return (
    <div className="min-h-screen bg-[#f6f9fd] p-5 md:p-8">

      {/* PAGE HEADER */}

      <section className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            ADMINISTRATION
          </p>

          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Dashboard Overview
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Monitor and manage your TopStudyTutor platform.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadDashboard(true)}
          disabled={loading || refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              refreshing ? "animate-spin" : ""
            }`}
          />

          {refreshing ? "Refreshing..." : "Refresh Data"}
        </button>
      </section>

      {/* WELCOME BANNER */}

      <section className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-sm md:p-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white">
              <TrendingUp className="h-4 w-4" />
              Platform Control Center
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Welcome to TopStudyTutor Admin
            </h3>

            <p className="mt-3 text-sm leading-6 text-blue-50 md:text-base">
              Manage student orders, track platform activity,
              monitor performance and keep your operations
              running smoothly.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15">
            <ShoppingCart className="h-8 w-8 text-white" />
          </div>
        </div>
      </section>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="mb-6 flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />

            <div>
              <p className="text-sm font-semibold text-red-700">
                Unable to load dashboard
              </p>

              <p className="mt-1 text-sm text-red-600">
                {error}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => loadDashboard()}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* STATISTICS */}

      <section className="mb-8">
        <div className="mb-5">
          <h3 className="text-lg font-bold text-slate-900">
            Platform Statistics
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            An overview of your platform performance.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.title}
              {...stat}
              value={
                loading && !error
                  ? "..."
                  : stat.value
              }
            />
          ))}
        </div>
      </section>

      {/* RECENT ORDERS AND QUICK ACTIONS */}

      <div className="grid gap-6 xl:grid-cols-3">

        {/* RECENT ORDERS */}

        <section className="min-w-0 xl:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 md:px-6">
              <div>
                <h3 className="font-bold text-slate-900">
                  Recent Orders
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  The latest orders received.
                </p>
              </div>

              <Link
                href="/admin/orders"
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">

                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Order
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Student
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Subject
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Amount
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Status
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Date
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-12 text-center text-sm text-slate-400"
                      >
                        Loading recent orders...
                      </td>
                    </tr>
                  ) : recentOrders.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-12 text-center"
                      >
                        <div className="flex flex-col items-center">
                          <ShoppingCart className="mb-3 h-8 w-8 text-slate-300" />

                          <p className="text-sm font-semibold text-slate-600">
                            No orders yet
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            New orders will appear here.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    recentOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="border-b border-slate-100 transition last:border-0 hover:bg-slate-50/70"
                      >
                        <td className="px-5 py-4">
                          <Link
                            href={`/admin/orders/${order.id}`}
                            className="text-sm font-semibold text-blue-600 hover:underline"
                          >
                            #{order.id}
                          </Link>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          User #{order.user_id}
                        </td>

                        <td className="max-w-[180px] px-5 py-4">
                          <p className="truncate text-sm font-medium text-slate-700">
                            {order.subject || order.title || "—"}
                          </p>

                          {order.title && order.subject && (
                            <p className="mt-1 truncate text-xs text-slate-400">
                              {order.title}
                            </p>
                          )}
                        </td>

                        <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                          {order.budget !== null &&
                          order.budget !== undefined
                            ? formatCurrency(Number(order.budget))
                            : "—"}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusClasses(
                              order.status
                            )}`}
                          >
                            {order.status || "Unknown"}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-500">
                          {formatDate(order.created_at)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {!loading && recentOrders.length > 0 && (
              <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
                Showing the latest {recentOrders.length} orders.
              </div>
            )}
          </div>
        </section>

        {/* QUICK ACTIONS */}

        <section>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h3 className="font-bold text-slate-900">
                Quick Actions
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Frequently used administration tools.
              </p>
            </div>

            <div className="space-y-3">
              {quickActions.map((action) => (
                <QuickAction
                  key={action.title}
                  {...action}
                />
              ))}
            </div>
          </div>

          {/* ORDER PROGRESS */}

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-slate-900">
              Order Progress
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Current order status breakdown.
            </p>

            <div className="mt-5 space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-600">
                    Pending
                  </span>

                  <span className="font-semibold text-slate-900">
                    {loading ? "..." : statistics.pendingOrders}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-orange-500 transition-all"
                    style={{
                      width: `${
                        statistics.totalOrders > 0
                          ? Math.min(
                              (statistics.pendingOrders /
                                statistics.totalOrders) *
                                100,
                              100
                            )
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-600">
                    In Progress
                  </span>

                  <span className="font-semibold text-slate-900">
                    {loading ? "..." : statistics.inProgressOrders}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all"
                    style={{
                      width: `${
                        statistics.totalOrders > 0
                          ? Math.min(
                              (statistics.inProgressOrders /
                                statistics.totalOrders) *
                                100,
                              100
                            )
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-600">
                    Completed
                  </span>

                  <span className="font-semibold text-slate-900">
                    {loading ? "..." : statistics.completedOrders}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-green-500 transition-all"
                    style={{
                      width: `${
                        statistics.totalOrders > 0
                          ? Math.min(
                              (statistics.completedOrders /
                                statistics.totalOrders) *
                                100,
                              100
                            )
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* BOTTOM SUMMARY CARDS */}

      <section className="mt-6 grid gap-4 md:grid-cols-3">

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Completed Orders
            </p>

            <p className="mt-1 text-xl font-extrabold text-slate-900">
              {loading ? "..." : statistics.completedOrders.toLocaleString()}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Successfully delivered
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50">
            <MessageSquare className="h-5 w-5 text-purple-600" />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Unread Messages
            </p>

            <p className="mt-1 text-xl font-extrabold text-slate-900">
              {loading ? "..." : statistics.unreadMessages.toLocaleString()}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Messages requiring attention
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
            <FileText className="h-5 w-5 text-blue-600" />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              In Progress Orders
            </p>

            <p className="mt-1 text-xl font-extrabold text-slate-900">
              {loading ? "..." : statistics.inProgressOrders.toLocaleString()}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Currently being processed
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="mt-8 border-t border-slate-200 pt-5">
        <div className="flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} TopStudyTutor. Admin Portal.
          </p>

          <p>
            Secure Administration ·{" "}
            <span className="font-semibold text-green-600">
              System Protected
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
