"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Eye,
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  Users,
  Wallet,
  SlidersHorizontal,
  X,
} from "lucide-react";
import api from "@/lib/axios";

type Order = {
  id: number;
  user_id: number;
  title: string | null;
  subject: string | null;
  service_type: string | null;
  academic_level: string | null;
  pages: number | null;
  spacing: string | null;
  citation_style: string | null;
  deadline: string | null;
  instructions: string | null;
  budget: number | string | null;
  status: string | null;
  pricing_status: string | null;
  assigned_admin_id: number | null;
  client_timezone: string | null;
  payment_claim_status?: string | null;
  payment_method?: string | null;
  payment_approved?: boolean;
  created_at: string;
  updated_at: string;
};

type OrdersResponse = {
  success: boolean;
  orders: Order[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type OrderStatistics = {
  totalOrders: number;
  pendingOrders: number;
  inProgressOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  pricingReviewOrders: number;
  pendingPaymentClaims: number;
  totalStudents: number;
  totalBudget: number;
};

const PAGE_SIZE = 10;

const STATUS_OPTIONS = [
  { value: "", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "in progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

const PRICING_OPTIONS = [
  { value: "", label: "All pricing statuses" },
  { value: "pending_review", label: "Pending review" },
  { value: "calculated", label: "Calculated" },
  { value: "priced", label: "Priced" },
];

function formatCurrency(value: number | string | null | undefined) {
  const amount = Number(value ?? 0);

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
}

function formatDate(value: string | null | undefined) {
  if (!value) return "Not set";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not set";

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatStatus(value: string | null | undefined) {
  if (!value) return "Unknown";

  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function statusClasses(value: string | null | undefined) {
  const status = (value || "").toLowerCase().trim();

  if (status === "completed") {
    return "bg-green-50 text-green-700 ring-green-600/20";
  }

  if (status === "in progress") {
    return "bg-blue-50 text-blue-700 ring-blue-600/20";
  }

  if (status === "pending") {
    return "bg-amber-50 text-amber-700 ring-amber-600/20";
  }

  if (status === "cancelled") {
    return "bg-red-50 text-red-700 ring-red-600/20";
  }

  return "bg-gray-100 text-gray-600 ring-gray-500/20";
}

function pricingClasses(value: string | null | undefined) {
  const status = (value || "").toLowerCase().trim();

  if (status === "priced" || status === "calculated") {
    return "bg-green-50 text-green-700 ring-green-600/20";
  }

  if (status === "pending_review") {
    return "bg-amber-50 text-amber-700 ring-amber-600/20";
  }

  return "bg-gray-100 text-gray-600 ring-gray-500/20";
}

function paymentClasses(value: string | null | undefined, approved?: boolean) {
  if (approved || value === "approved") {
    return "bg-green-50 text-green-700 ring-green-600/20";
  }

  if (value === "pending") {
    return "bg-amber-50 text-amber-700 ring-amber-600/20";
  }

  if (value === "rejected") {
    return "bg-red-50 text-red-700 ring-red-600/20";
  }

  return "bg-gray-100 text-gray-600 ring-gray-500/20";
}

function paymentLabel(value: string | null | undefined, approved?: boolean) {
  if (approved || value === "approved") return "Approved";
  if (value === "pending") return "Awaiting verification";
  if (value === "rejected") return "Rejected";
  return "No payment claim";
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  iconClass: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-gray-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-gray-500">{description}</p>
        </div>

        <div className={`rounded-lg p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statistics, setStatistics] = useState<OrderStatistics | null>(null);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [pricingFilter, setPricingFilter] = useState("");
  const [sortDirection, setSortDirection] = useState<"desc" | "asc">("desc");

  const [page, setPage] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);

    return () => window.clearTimeout(timeout);
  }, [search]);

  const loadStatistics = useCallback(async () => {
    try {
      const response = await api.get("/admin/orders/statistics");

      if (response.data?.success && response.data.statistics) {
        setStatistics(response.data.statistics);
      }
    } catch (err) {
      console.error("Failed to load order statistics:", err);
    }
  }, []);

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get<OrdersResponse>("/admin/orders", {
        params: {
          page,
          limit: PAGE_SIZE,
          sort: sortDirection,
          ...(debouncedSearch
            ? { search: debouncedSearch }
            : {}),
          ...(statusFilter ? { status: statusFilter } : {}),
          ...(pricingFilter
            ? { pricing_status: pricingFilter }
            : {}),
        },
      });

      if (!response.data?.success) {
        throw new Error("The server could not retrieve the orders.");
      }

      setOrders(response.data.orders || []);
      setTotalOrders(response.data.pagination?.total || 0);
      setTotalPages(response.data.pagination?.totalPages || 0);
    } catch (err: unknown) {
      console.error("Failed to load admin orders:", err);

      const message =
        err instanceof Error
          ? err.message
          : "Unable to load orders. Please try again.";

      setError(message);
      setOrders([]);
      setTotalOrders(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [page, sortDirection, debouncedSearch, statusFilter, pricingFilter]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  useEffect(() => {
    loadStatistics();
  }, [loadStatistics]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([loadOrders(), loadStatistics()]);
  };

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setStatusFilter("");
    setPricingFilter("");
    setSortDirection("desc");
    setPage(1);
  };

  const hasFilters =
    search !== "" ||
    statusFilter !== "" ||
    pricingFilter !== "" ||
    sortDirection !== "desc";

  const firstOrder = totalOrders === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastOrder = Math.min(page * PAGE_SIZE, totalOrders);

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Admin</span>
            <span>/</span>
            <span className="text-gray-700">Orders</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
            Orders
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Review, search, and manage student orders.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing || loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total orders"
          value={statistics?.totalOrders ?? "—"}
          description="All orders in the system"
          icon={ClipboardList}
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Pending orders"
          value={statistics?.pendingOrders ?? "—"}
          description="Awaiting progress"
          icon={Clock}
          iconClass="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Completed orders"
          value={statistics?.completedOrders ?? "—"}
          description="Successfully completed"
          icon={CheckCircle2}
          iconClass="bg-green-50 text-green-600"
        />

        <StatCard
          title="Total order budget"
          value={
            statistics
              ? formatCurrency(statistics.totalBudget)
              : "—"
          }
          description="Sum of order budgets, not confirmed payments"
          icon={Wallet}
          iconClass="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Secondary statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
            <Users size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500">Students with orders</p>
            <p className="text-lg font-semibold text-gray-900">
              {statistics?.totalStudents ?? "—"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="rounded-lg bg-amber-50 p-2.5 text-amber-600">
            <AlertCircle size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500">Pricing reviews</p>
            <p className="text-lg font-semibold text-gray-900">
              {statistics?.pricingReviewOrders ?? "—"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="rounded-lg bg-amber-50 p-2.5 text-amber-600">
            <Wallet size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500">Pending payment claims</p>
            <p className="text-lg font-semibold text-gray-900">
              {statistics?.pendingPaymentClaims ?? "—"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="rounded-lg bg-gray-100 p-2.5 text-gray-600">
            <ClipboardList size={20} />
          </div>
          <div>
            <p className="text-xs text-gray-500">Cancelled orders</p>
            <p className="text-lg font-semibold text-gray-900">
              {statistics?.cancelledOrders ?? "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Orders table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                All orders
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {totalOrders} {totalOrders === 1 ? "order" : "orders"} found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 sm:w-64">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search orders..."
                  className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => {
                  setStatusFilter(event.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                aria-label="Filter by order status"
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <select
                value={pricingFilter}
                onChange={(event) => {
                  setPricingFilter(event.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                aria-label="Filter by pricing status"
              >
                {PRICING_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <SlidersHorizontal size={14} />
              <span>Sort by order date:</span>
              <button
                type="button"
                onClick={() =>
                  setSortDirection((current) =>
                    current === "desc" ? "asc" : "desc"
                  )
                }
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                {sortDirection === "desc" ? "Newest first" : "Oldest first"}
              </button>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 transition hover:text-red-600"
              >
                <X size={14} />
                Clear filters
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="m-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-medium">Could not load orders</p>
              <p className="mt-1">{error}</p>
              <button
                type="button"
                onClick={loadOrders}
                className="mt-2 font-semibold underline underline-offset-2"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1200px] text-left">
            <thead className="bg-gray-50">
              <tr className="border-b border-gray-200">
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Order
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Student
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Assignment
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Deadline
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Budget
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Pricing
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Payment
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Status
                </th>
                <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index}>
                    {Array.from({ length: 9 }).map((__, cellIndex) => (
                      <td key={cellIndex} className="px-5 py-5">
                        <div className="h-4 animate-pulse rounded bg-gray-100" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-5 py-16 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <div className="rounded-full bg-gray-100 p-4 text-gray-400">
                        <ClipboardList size={25} />
                      </div>
                      <h3 className="mt-4 text-sm font-semibold text-gray-900">
                        No orders found
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {hasFilters
                          ? "Try changing your search or filters."
                          : "Orders will appear here when students place them."}
                      </p>
                      {hasFilters && (
                        <button
                          type="button"
                          onClick={clearFilters}
                          className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                          Clear filters
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition hover:bg-gray-50/70"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-900">
                        #{order.id}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {formatDate(order.created_at)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-gray-800">
                        Student #{order.user_id}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        User ID: {order.user_id}
                      </p>
                    </td>

                    <td className="max-w-[240px] px-5 py-4">
                      <p className="truncate text-sm font-medium text-gray-900">
                        {order.title || "Untitled order"}
                      </p>
                      <p className="mt-1 truncate text-xs text-gray-500">
                        {[order.subject, order.service_type]
                          .filter(Boolean)
                          .join(" · ") || "No subject specified"}
                      </p>
                      {order.academic_level && (
                        <p className="mt-1 text-xs text-gray-400">
                          {order.academic_level}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-gray-700">
                        {formatDate(order.deadline)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-900">
                        {formatCurrency(order.budget)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${pricingClasses(
                          order.pricing_status
                        )}`}
                      >
                        {formatStatus(order.pricing_status)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${paymentClasses(
                          order.payment_claim_status,
                          order.payment_approved
                        )}`}
                      >
                        {paymentLabel(
                          order.payment_claim_status,
                          order.payment_approved
                        )}
                      </span>
                      {order.payment_method && (
                        <p className="mt-1 text-xs text-gray-500">
                          {formatStatus(order.payment_method)}
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusClasses(
                          order.status
                        )}`}
                      >
                        {formatStatus(order.status)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={14} />
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 px-5 py-4 sm:flex-row">
          <p className="text-sm text-gray-500">
            {totalOrders === 0 ? (
              "No orders to display"
            ) : (
              <>
                Showing{" "}
                <span className="font-medium text-gray-800">
                  {firstOrder}–{lastOrder}
                </span>{" "}
                of{" "}
                <span className="font-medium text-gray-800">
                  {totalOrders}
                </span>{" "}
                orders
              </>
            )}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1 || loading}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <span className="px-2 text-sm text-gray-600">
              Page {totalPages === 0 ? 0 : page} of {totalPages}
            </span>

            <button
              type="button"
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              disabled={page >= totalPages || loading}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}