"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Loader2,
  MessageSquare,
  RefreshCw,
  User,
  Wallet,
  AlertCircle,
  ClipboardList,
  X,
  Banknote,
} from "lucide-react";
import api from "@/lib/axios";
import {
  AdminPaymentClaim,
  AdminOrder,
} from "@/services/adminOrderService";
import {
  getAdminOrderPaymentClaims,
  reviewPaymentClaim,
} from "@/services/paymentService";

type Order = AdminOrder & {
  payment_claims?: AdminPaymentClaim[];
};

type AdminUser = {
  id: number;
  first_name: string | null;
  last_name: string | null;
  email: string;
};

type OrderResponse = {
  success: boolean;
  order: Order;
};

type ApiErrorResponse = {
  error?: string;
  message?: string;
};

const ORDER_STATUSES = [
  "Pending",
  "In Progress",
  "Completed",
  "Cancelled",
];

function getApiErrorMessage(error: unknown, fallback: string) {
  const axiosError = error as {
    response?: { data?: ApiErrorResponse };
    message?: string;
  };

  return (
    axiosError.response?.data?.error ||
    axiosError.response?.data?.message ||
    axiosError.message ||
    fallback
  );
}

function formatDate(value: string | null | undefined) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value: string | null | undefined) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatCurrency(value: number | string | null | undefined) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) return "—";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatKes(value: number | string | null | undefined) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) return "—";

  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatLabel(value: string | null | undefined) {
  if (!value) return "—";

  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getStatusClass(status: string | null | undefined) {
  const normalized = (status || "").toLowerCase().trim();

  if (normalized === "pending") {
    return "bg-amber-50 text-amber-700 ring-amber-600/20";
  }

  if (normalized === "in progress") {
    return "bg-blue-50 text-blue-700 ring-blue-600/20";
  }

  if (normalized === "completed") {
    return "bg-green-50 text-green-700 ring-green-600/20";
  }

  if (normalized === "cancelled") {
    return "bg-red-50 text-red-700 ring-red-600/20";
  }

  return "bg-gray-100 text-gray-600 ring-gray-500/20";
}

function getPricingClass(status: string | null | undefined) {
  const normalized = (status || "").toLowerCase().trim();

  if (normalized === "pending_review") {
    return "bg-amber-50 text-amber-700 ring-amber-600/20";
  }

  if (normalized === "calculated" || normalized === "priced") {
    return "bg-green-50 text-green-700 ring-green-600/20";
  }

  return "bg-gray-100 text-gray-600 ring-gray-500/20";
}

function getClaimClass(status: string | null | undefined) {
  const normalized = (status || "").toLowerCase().trim();

  if (normalized === "approved") {
    return "bg-green-50 text-green-700";
  }

  if (normalized === "rejected") {
    return "bg-red-50 text-red-700";
  }

  return "bg-amber-50 text-amber-700";
}

function SectionHeader({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4 md:px-6">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        <Icon size={18} />
      </div>
      <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
    </div>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="bg-white p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <p className="mt-1.5 break-words text-sm font-semibold text-gray-800">
        {value || "—"}
      </p>
    </div>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="break-all text-right text-xs font-semibold text-gray-800">
        {value}
      </span>
    </div>
  );
}

export default function AdminOrderDetailsPage() {
  const params = useParams();
  const rawId = params?.id;
  const orderId = Array.isArray(rawId) ? rawId[0] : rawId;

  const [order, setOrder] = useState<Order | null>(null);
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [paymentClaims, setPaymentClaims] = useState<AdminPaymentClaim[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [assigningAdmin, setAssigningAdmin] = useState(false);
  const [reviewingClaimId, setReviewingClaimId] = useState<number | null>(null);

  const [actionMessage, setActionMessage] = useState("");
  const [actionError, setActionError] = useState("");

  const [receivedAmounts, setReceivedAmounts] = useState<
    Record<number, string>
  >({});
  const [reviewNotes, setReviewNotes] = useState<
    Record<number, string>
  >({});

  const loadOrder = useCallback(
    async (showRefresh = false) => {
      if (!orderId) {
        setError("Invalid order ID.");
        setLoading(false);
        return;
      }

      try {
        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const response = await api.get<OrderResponse>(
          `/admin/orders/${orderId}`,
          {
            headers: {
              "Cache-Control": "no-cache",
            },
          }
        );

        if (!response.data?.success || !response.data?.order) {
          throw new Error("The server returned an invalid order response.");
        }

        setOrder(response.data.order);
      } catch (err: unknown) {
        console.error("ADMIN ORDER DETAILS ERROR:", err);

        setError(
          getApiErrorMessage(err, "Failed to load order.")
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [orderId]
  );

  const loadPaymentClaims = useCallback(async () => {
    if (!orderId) return;

    try {
      const response = await getAdminOrderPaymentClaims(orderId);
      setPaymentClaims(response.claims ?? []);
    } catch (err) {
      console.error("LOAD PAYMENT CLAIMS ERROR:", err);
    }
  }, [orderId]);

  const loadAdmins = useCallback(async () => {
    try {
      const response = await api.get("/admin/order-actions/admins");

      setAdmins(
        Array.isArray(response.data?.admins)
          ? response.data.admins
          : []
      );
    } catch (err) {
      console.error("LOAD ADMINS ERROR:", err);
    }
  }, []);

  useEffect(() => {
    loadOrder();
    loadAdmins();
    loadPaymentClaims();
  }, [loadOrder, loadAdmins, loadPaymentClaims]);

  async function updateStatus(newStatus: string) {
    if (!order || !ORDER_STATUSES.includes(newStatus)) return;
    if (newStatus === order.status) return;

    try {
      setUpdatingStatus(true);
      setActionMessage("");
      setActionError("");

      const response = await api.patch(
        `/admin/order-actions/${order.id}/status`,
        { status: newStatus }
      );

      if (!response.data?.success) {
        throw new Error("The server did not confirm the status update.");
      }

      setOrder((current) => {
        if (!current) return current;

        return {
          ...current,
          status: response.data?.order?.status || newStatus,
          updated_at:
            response.data?.order?.updated_at || current.updated_at,
        };
      });

      setActionMessage("Order status updated successfully.");
    } catch (err: unknown) {
      console.error("UPDATE STATUS ERROR:", err);

      setActionError(
        getApiErrorMessage(err, "Failed to update order status.")
      );
    } finally {
      setUpdatingStatus(false);
    }
  }

  async function assignAdmin(adminId: string) {
    if (!order) return;

    try {
      setAssigningAdmin(true);
      setActionMessage("");
      setActionError("");

      const parsedAdminId =
        adminId === "" ? null : Number(adminId);

      if (
        parsedAdminId !== null &&
        (!Number.isInteger(parsedAdminId) || parsedAdminId <= 0)
      ) {
        throw new Error("Invalid administrator ID.");
      }

      const response = await api.patch(
        `/admin/order-actions/${order.id}/assign`,
        { admin_id: parsedAdminId }
      );

      if (!response.data?.success) {
        throw new Error("The server did not confirm the assignment.");
      }

      setOrder((current) => {
        if (!current) return current;

        return {
          ...current,
          assigned_admin_id:
            response.data?.order?.assigned_admin_id ?? parsedAdminId,
          updated_at:
            response.data?.order?.updated_at || current.updated_at,
        };
      });

      setActionMessage(
        parsedAdminId === null
          ? "Order unassigned successfully."
          : "Order assigned successfully."
      );
    } catch (err: unknown) {
      console.error("ASSIGN ADMIN ERROR:", err);

      setActionError(
        getApiErrorMessage(err, "Failed to assign administrator.")
      );
    } finally {
      setAssigningAdmin(false);
    }
  }

  async function handleReviewClaim(
    claim: AdminPaymentClaim,
    status: "approved" | "rejected"
  ) {
    const amountValue = receivedAmounts[claim.id] ?? "";
    const amount = Number(amountValue);
    const reviewNote = reviewNotes[claim.id]?.trim() ?? "";

    if (
      status === "approved" &&
      (!amountValue || !Number.isFinite(amount) || amount <= 0)
    ) {
      setActionError(
        "Enter the actual KES amount received before approving this payment."
      );
      setActionMessage("");
      return;
    }

    try {
      setReviewingClaimId(claim.id);
      setActionMessage("");
      setActionError("");

      await reviewPaymentClaim(claim.id, {
        status,
        ...(status === "approved"
          ? { amount_received_kes: amount }
          : {}),
        ...(reviewNote ? { review_note: reviewNote } : {}),
      });

      setActionMessage(
        status === "approved"
          ? "Payment claim approved. The order payment is now verified."
          : "Payment claim rejected."
      );

      await Promise.all([
        loadOrder(true),
        loadPaymentClaims(),
      ]);
    } catch (err: unknown) {
      console.error("REVIEW PAYMENT CLAIM ERROR:", err);

      setActionError(
        getApiErrorMessage(err, "Failed to review payment claim.")
      );
    } finally {
      setReviewingClaimId(null);
    }
  }

  function getAdminName(adminId: number | null) {
    if (!adminId) return "Unassigned";

    const adminUser = admins.find((item) => item.id === adminId);

    if (!adminUser) return `Admin #${adminId}`;

    const name = [adminUser.first_name, adminUser.last_name]
      .filter(Boolean)
      .join(" ");

    return name || adminUser.email;
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
          <p className="mt-4 text-sm font-semibold text-gray-700">
            Loading order...
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Retrieving order information
          </p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl items-center justify-center">
        <div className="w-full rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
            <AlertCircle size={25} />
          </div>

          <h1 className="mt-5 text-lg font-bold text-gray-900">
            Unable to load order
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            {error || "The requested order could not be found."}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/admin/orders"
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Back to Orders
            </Link>

            <button
              type="button"
              onClick={() => loadOrder()}
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const pendingClaims = paymentClaims.filter(
    (claim) => claim.status === "pending"
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/admin/orders" className="hover:text-blue-600">
              Orders
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-700">
              #{order.id}
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
            Order details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Review the assignment, verify payment and manage its status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            loadOrder(true);
            loadPaymentClaims();
          }}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <Link
        href="/admin/orders"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-blue-600"
      >
        <ArrowLeft size={16} />
        Back to Orders
      </Link>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                ORDER #{order.id}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusClass(
                  order.status
                )}`}
              >
                {formatLabel(order.status)}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${getPricingClass(
                  order.pricing_status
                )}`}
              >
                Pricing: {formatLabel(order.pricing_status)}
              </span>
            </div>

            <h2 className="break-words text-2xl font-bold tracking-tight text-gray-900">
              {order.title || "Untitled order"}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {order.subject || "No subject specified"}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500">
              <span>
                Created{" "}
                <strong className="text-gray-700">
                  {formatDateTime(order.created_at)}
                </strong>
              </span>

              <span>
                Updated{" "}
                <strong className="text-gray-700">
                  {formatDateTime(order.updated_at)}
                </strong>
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-gray-50 p-5 lg:min-w-[200px]">
            <p className="text-xs font-medium text-gray-500">
              Current order budget
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
              {formatCurrency(order.budget)}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Full quoted amount in USD
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <SectionHeader
              icon={ClipboardList}
              title="Assignment details"
            />

            <div className="grid gap-px bg-gray-100 sm:grid-cols-2 lg:grid-cols-3">
              <InfoItem
                label="Service"
                value={order.service_type || "Not specified"}
              />
              <InfoItem
                label="Academic level"
                value={order.academic_level || "Not specified"}
              />
              <InfoItem
                label="Pages"
                value={order.pages ?? "Not specified"}
              />
              <InfoItem
                label="Spacing"
                value={order.spacing || "Not specified"}
              />
              <InfoItem
                label="Citation style"
                value={order.citation_style || "Not specified"}
              />
              <InfoItem
                label="Order ID"
                value={`#${order.id}`}
              />
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <CalendarDays size={21} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Deadline
                </p>
                <p className="mt-1 text-lg font-bold text-gray-900">
                  {formatDateTime(order.deadline)}
                </p>

                {order.client_timezone && (
                  <p className="mt-1 text-xs text-gray-400">
                    Client timezone: {order.client_timezone}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <SectionHeader
              icon={MessageSquare}
              title="Student instructions"
            />

            <div className="p-5 md:p-6">
              {order.instructions ? (
                <div className="whitespace-pre-wrap rounded-lg bg-gray-50 p-5 text-sm leading-7 text-gray-700">
                  {order.instructions}
                </div>
              ) : (
                <div className="rounded-lg bg-gray-50 p-5 text-sm text-gray-400">
                  No additional instructions were provided.
                </div>
              )}
            </div>
          </section>

          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <SectionHeader icon={FileText} title="Order files" />

            <div className="p-5 md:p-6">
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-8 text-center">
                <FileText className="mx-auto h-8 w-8 text-gray-300" />
                <p className="mt-3 text-sm font-semibold text-gray-700">
                  File management
                </p>
                <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-gray-400">
                  The existing upload and download routes have not yet been
                  connected to this section.
                </p>
              </div>
            </div>
          </section>

          {/* Payment verification */}
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <SectionHeader
              icon={Banknote}
              title="Payment verification"
            />

            <div className="space-y-5 p-5 md:p-6">
              <div className="rounded-lg bg-gray-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      Payment claims awaiting review
                    </p>
                    <p className="mt-1 text-2xl font-bold text-gray-900">
                      {pendingClaims.length}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      order.payment_approved
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {order.payment_approved
                      ? "Payment approved"
                      : "Not yet approved"}
                  </span>
                </div>

                <p className="mt-3 text-sm text-gray-600">
                  Compare each claim with the M-Pesa statement. Enter the
                  actual KES amount received before approving a claim.
                </p>
              </div>

              {paymentClaims.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-200 p-6 text-center">
                  <Wallet className="mx-auto h-8 w-8 text-gray-300" />
                  <p className="mt-3 text-sm font-semibold text-gray-700">
                    No payment claims submitted
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Student payment confirmations will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {paymentClaims.map((claim) => {
                    const isPending = claim.status === "pending";
                    const isReviewing = reviewingClaimId === claim.id;

                    return (
                      <div
                        key={claim.id}
                        className="rounded-xl border border-gray-200 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-semibold text-gray-900">
                              {claim.first_name || claim.last_name
                                ? `${claim.first_name ?? ""} ${claim.last_name ?? ""}`.trim()
                                : `Student #${claim.user_id}`}
                            </p>

                            {claim.email && (
                              <p className="mt-1 text-xs text-gray-500">
                                {claim.email}
                              </p>
                            )}
                          </div>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getClaimClass(
                              claim.status
                            )}`}
                          >
                            {formatLabel(claim.status)}
                          </span>
                        </div>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <div className="rounded-lg bg-gray-50 p-3">
                            <p className="text-xs text-gray-500">
                              Payment method
                            </p>
                            <p className="mt-1 text-sm font-semibold text-gray-900">
                              {formatLabel(claim.payment_method)}
                            </p>
                          </div>

                          <div className="rounded-lg bg-gray-50 p-3">
                            <p className="text-xs text-gray-500">
                              Submitted
                            </p>
                            <p className="mt-1 text-sm font-semibold text-gray-900">
                              {formatDateTime(claim.submitted_at)}
                            </p>
                          </div>
                        </div>

                        {claim.amount_received_kes !== null && (
                          <div className="mt-3 rounded-lg bg-green-50 p-3">
                            <p className="text-xs text-green-700">
                              Amount recorded as received
                            </p>
                            <p className="mt-1 font-bold text-green-800">
                              {formatKes(claim.amount_received_kes)}
                            </p>
                          </div>
                        )}

                        {claim.review_note && (
                          <div className="mt-3 rounded-lg bg-gray-50 p-3">
                            <p className="text-xs font-semibold text-gray-500">
                              Review note
                            </p>
                            <p className="mt-1 whitespace-pre-wrap text-sm text-gray-700">
                              {claim.review_note}
                            </p>
                          </div>
                        )}

                        {isPending && (
                          <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">
                            <div>
                              <label
                                htmlFor={`received-amount-${claim.id}`}
                                className="mb-1.5 block text-xs font-semibold text-gray-600"
                              >
                                Actual amount received (KES)
                              </label>

                              <input
                                id={`received-amount-${claim.id}`}
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={receivedAmounts[claim.id] ?? ""}
                                onChange={(event) =>
                                  setReceivedAmounts((current) => ({
                                    ...current,
                                    [claim.id]: event.target.value,
                                  }))
                                }
                                placeholder="Enter amount from M-Pesa statement"
                                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor={`review-note-${claim.id}`}
                                className="mb-1.5 block text-xs font-semibold text-gray-600"
                              >
                                Review note (optional)
                              </label>

                              <textarea
                                id={`review-note-${claim.id}`}
                                rows={2}
                                value={reviewNotes[claim.id] ?? ""}
                                onChange={(event) =>
                                  setReviewNotes((current) => ({
                                    ...current,
                                    [claim.id]: event.target.value,
                                  }))
                                }
                                placeholder="Add a note for this payment review"
                                className="w-full resize-y rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                              />
                            </div>

                            <div className="flex flex-col gap-2 sm:flex-row">
                              <button
                                type="button"
                                onClick={() =>
                                  handleReviewClaim(claim, "approved")
                                }
                                disabled={isReviewing}
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                {isReviewing ? (
                                  <Loader2
                                    size={16}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <CheckCircle2 size={16} />
                                )}
                                Approve Payment
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleReviewClaim(claim, "rejected")
                                }
                                disabled={isReviewing}
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                <X size={16} />
                                Reject Claim
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-900">
              Student
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <User size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-gray-800">
                  Student #{order.user_id}
                </p>
                <p className="mt-0.5 text-xs text-gray-400">
                  Student account
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-gray-100 pt-3">
              <InfoRow
                label="User ID"
                value={String(order.user_id)}
              />
              <InfoRow
                label="Timezone"
                value={order.client_timezone || "Not provided"}
              />
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-900">
              Order overview
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Clock3 size={20} />
              </div>

              <div>
                <p className="text-xs text-gray-400">Current status</p>
                <span
                  className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusClass(
                    order.status
                  )}`}
                >
                  {formatLabel(order.status)}
                </span>
              </div>
            </div>

            <div className="mt-5 border-t border-gray-100 pt-3">
              <InfoRow
                label="Pricing"
                value={formatLabel(order.pricing_status)}
              />
              <InfoRow
                label="Assigned admin"
                value={getAdminName(order.assigned_admin_id)}
              />
              <InfoRow
                label="Budget"
                value={formatCurrency(order.budget)}
              />
              <InfoRow
                label="Payment"
                value={
                  order.payment_approved
                    ? "Approved"
                    : "Awaiting approval"
                }
              />
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-900">
              Manage order
            </h2>

            {actionMessage && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-3 text-xs font-medium text-green-700"
              >
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                <span>{actionMessage}</span>
              </div>
            )}

            {actionError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-xs font-medium text-red-700"
              >
                <X size={16} className="mt-0.5 shrink-0" />
                <span>{actionError}</span>
              </div>
            )}

            <div className="mt-5">
              <label
                htmlFor="order-status"
                className="mb-2 block text-xs font-semibold text-gray-500"
              >
                Update order status
              </label>

              <div className="relative">
                <select
                  id="order-status"
                  value={order.status ?? ""}
                  disabled={updatingStatus}
                  onChange={(event) =>
                    updateStatus(event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm font-medium text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50"
                >
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                {updatingStatus && (
                  <Loader2 className="absolute right-9 top-3.5 h-4 w-4 animate-spin text-blue-600" />
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="assigned-admin"
                className="mb-2 block text-xs font-semibold text-gray-500"
              >
                Assign administrator
              </label>

              <div className="relative">
                <select
                  id="assigned-admin"
                  value={order.assigned_admin_id ?? ""}
                  disabled={assigningAdmin}
                  onChange={(event) =>
                    assignAdmin(event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm font-medium text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50"
                >
                  <option value="">Unassigned</option>

                  {admins.map((adminUser) => {
                    const name = [
                      adminUser.first_name,
                      adminUser.last_name,
                    ]
                      .filter(Boolean)
                      .join(" ");

                    return (
                      <option
                        key={adminUser.id}
                        value={adminUser.id}
                      >
                        {name || adminUser.email}
                      </option>
                    );
                  })}
                </select>

                {assigningAdmin && (
                  <Loader2 className="absolute right-9 top-3.5 h-4 w-4 animate-spin text-blue-600" />
                )}
              </div>

              {admins.length === 0 && (
                <p className="mt-2 text-xs text-gray-400">
                  No administrators were returned by the server.
                </p>
              )}
            </div>

            <div className="mt-5 rounded-lg bg-gray-50 p-3">
              <div className="flex items-start gap-2 text-xs leading-5 text-gray-500">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                <p>
                  Changes are saved through the existing admin API.
                  The page updates after the server confirms the action.
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}