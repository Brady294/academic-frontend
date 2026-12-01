
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  FileText,
  CalendarDays,
  UserRound,
  Clock,
  CheckCircle2,
  AlertCircle,
  Save,
  X,
  ChevronRight,
  MessageSquare,
} from "lucide-react";
import api from "@/lib/axios";

type RevisionStatus = "Pending" | "In Progress" | "Completed";

type Revision = {
  id: number;
  order_id: number;
  user_id: number;
  title: string;
  instructions: string;
  status: RevisionStatus;
  admin_response: string | null;
  due_date: string | null;
  created_at: string;
  order_title: string | null;
  student_name: string | null;
  student_email: string | null;
};

type RevisionsResponse = {
  success: boolean;
  revisions: Revision[];
  error?: string;
};

const STATUS_OPTIONS: RevisionStatus[] = [
  "Pending",
  "In Progress",
  "Completed",
];

function formatDate(value: string | null) {
  if (!value) return "Not set";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function toDateInput(value: string | null) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function statusClasses(status: RevisionStatus) {
  switch (status) {
    case "Pending":
      return "bg-amber-50 text-amber-700";
    case "In Progress":
      return "bg-blue-50 text-blue-700";
    case "Completed":
      return "bg-emerald-50 text-emerald-700";
  }
}

function getErrorMessage(error: unknown) {
  const err = error as {
    response?: { data?: { error?: string; message?: string } };
    message?: string;
  };

  return (
    err.response?.data?.error ||
    err.response?.data?.message ||
    err.message ||
    "Something went wrong. Please try again."
  );
}

export default function AdminRevisionsPage() {
  const [revisions, setRevisions] = useState<Revision[]>([]);
  const [selectedRevision, setSelectedRevision] = useState<Revision | null>(
    null
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [responseText, setResponseText] = useState("");
  const [status, setStatus] = useState<RevisionStatus>("Pending");
  const [dueDate, setDueDate] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadRevisions = useCallback(async (refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const response = await api.get<RevisionsResponse>("/admin/revisions");

      if (!response.data.success) {
        throw new Error(response.data.error || "Unable to load revisions.");
      }

      const data = response.data.revisions || [];
      setRevisions(data);

      setSelectedRevision((current) => {
        if (!current) return null;

        return data.find((item) => item.id === current.id) || null;
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadRevisions();
  }, [loadRevisions]);

  useEffect(() => {
    if (!selectedRevision) {
      setResponseText("");
      setStatus("Pending");
      setDueDate("");
      return;
    }

    setResponseText(selectedRevision.admin_response || "");
    setStatus(selectedRevision.status);
    setDueDate(toDateInput(selectedRevision.due_date));
    setSuccess("");
  }, [selectedRevision?.id]);

  const filteredRevisions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return revisions.filter((revision) => {
      const matchesStatus =
        statusFilter === "All" || revision.status === statusFilter;

      const matchesSearch =
        !query ||
        revision.title.toLowerCase().includes(query) ||
        revision.instructions.toLowerCase().includes(query) ||
        String(revision.id).includes(query) ||
        String(revision.order_id).includes(query) ||
        String(revision.user_id).includes(query) ||
        (revision.student_name || "").toLowerCase().includes(query) ||
        (revision.student_email || "").toLowerCase().includes(query) ||
        (revision.order_title || "").toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [revisions, search, statusFilter]);

  const counts = useMemo(
    () => ({
      total: revisions.length,
      pending: revisions.filter((item) => item.status === "Pending").length,
      inProgress: revisions.filter((item) => item.status === "In Progress")
        .length,
      completed: revisions.filter((item) => item.status === "Completed").length,
    }),
    [revisions]
  );

  const handleSave = async () => {
    if (!selectedRevision || saving) return;

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await api.patch(
        `/admin/revisions/${selectedRevision.id}`,
        {
          status,
          admin_response: responseText,
          due_date: dueDate || null,
        }
      );

      if (!response.data.success) {
        throw new Error(response.data.error || "Unable to save revision.");
      }

      const updatedRevision: Revision =
        response.data.revision || {
          ...selectedRevision,
          status,
          admin_response: responseText,
          due_date: dueDate || null,
        };

      setRevisions((current) =>
        current.map((item) =>
          item.id === updatedRevision.id ? updatedRevision : item
        )
      );

      setSelectedRevision(updatedRevision);
      setSuccess("Revision updated successfully.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FileText size={16} />
            <span>Management</span>
            <span>/</span>
            <span className="text-slate-700">Revisions</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Revision requests
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Review student requests, manage deadlines, and send responses.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadRevisions(true)}
          disabled={refreshing || loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          {
            label: "Total requests",
            value: counts.total,
            icon: FileText,
            color: "bg-slate-100 text-slate-600",
          },
          {
            label: "Pending",
            value: counts.pending,
            icon: Clock,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "In progress",
            value: counts.inProgress,
            icon: RefreshCw,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Completed",
            value: counts.completed,
            icon: CheckCircle2,
            color: "bg-emerald-50 text-emerald-600",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">
                    {loading ? "—" : item.value}
                  </p>
                </div>
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={21} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alerts */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p className="flex-1">{error}</p>
          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      {/* Search and filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by student, order or revision..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["All", ...STATUS_OPTIONS].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setStatusFilter(option)}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  statusFilter === option
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
        {/* Revision list */}
        <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">
              All revision requests
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredRevisions.length} matching requests
            </p>
          </div>

          {loading ? (
            <div className="space-y-4 p-5">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="animate-pulse space-y-2">
                  <div className="h-4 w-1/2 rounded bg-slate-100" />
                  <div className="h-3 w-1/3 rounded bg-slate-100" />
                  <div className="h-3 w-2/3 rounded bg-slate-100" />
                  <div className="border-b border-slate-100 pt-3" />
                </div>
              ))}
            </div>
          ) : filteredRevisions.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <FileText size={34} className="mx-auto text-slate-300" />
              <p className="mt-3 font-semibold text-slate-700">
                No revision requests found
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Try changing your search or status filter.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredRevisions.map((revision) => {
                const active = selectedRevision?.id === revision.id;

                return (
                  <button
                    key={revision.id}
                    type="button"
                    onClick={() => setSelectedRevision(revision)}
                    className={`w-full p-5 text-left transition ${
                      active
                        ? "bg-blue-50/70"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-slate-900">
                          {revision.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Revision #{revision.id} · Order #{revision.order_id}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses(
                          revision.status
                        )}`}
                      >
                        {revision.status}
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                      {revision.instructions}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <UserRound size={13} />
                        {revision.student_name ||
                          `Student #${revision.user_id}`}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={13} />
                        {formatDate(revision.created_at)}
                      </span>

                      <span className="ml-auto inline-flex items-center gap-1 font-semibold text-blue-600">
                        View details
                        <ChevronRight size={14} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Selected revision detail */}
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm">
          {!selectedRevision ? (
            <div className="flex min-h-[450px] flex-col items-center justify-center px-6 text-center">
              <div className="rounded-2xl bg-blue-50 p-4 text-blue-600">
                <FileText size={28} />
              </div>
              <h2 className="mt-4 font-semibold text-slate-800">
                Select a revision
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Choose a request to view its details and manage it.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <div>
                  <h2 className="font-semibold text-slate-900">
                    Revision details
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Request #{selectedRevision.id}
                  </p>
                </div>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses(
                    selectedRevision.status
                  )}`}
                >
                  {selectedRevision.status}
                </span>
              </div>

              <div className="space-y-5 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Revision title
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">
                    {selectedRevision.title}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-400">Student</p>
                    <p className="mt-1 truncate text-sm font-semibold text-slate-800">
                      {selectedRevision.student_name ||
                        `Student #${selectedRevision.user_id}`}
                    </p>
                    <p className="mt-1 break-all text-xs text-slate-500">
                      {selectedRevision.student_email || "Email unavailable"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-400">Order</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      #{selectedRevision.order_id}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                      {selectedRevision.order_title || "Order title unavailable"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Student instructions
                  </p>
                  <div className="mt-2 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                    {selectedRevision.instructions}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <CalendarDays size={14} />
                  Submitted {formatDate(selectedRevision.created_at)}
                </div>

                <div className="border-t border-slate-100 pt-5">
                  <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                    <MessageSquare size={17} className="text-blue-600" />
                    Manage revision
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Revision status
                      </label>
                      <select
                        value={status}
                        onChange={(event) =>
                          setStatus(event.target.value as RevisionStatus)
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                      >
                        {STATUS_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Due date
                      </label>
                      <input
                        type="date"
                        value={dueDate}
                        onChange={(event) => setDueDate(event.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                      />
                      <p className="mt-1 text-xs text-slate-400">
                        Leave empty to remove the deadline.
                      </p>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Administrator response
                      </label>
                      <textarea
                        rows={5}
                        value={responseText}
                        onChange={(event) =>
                          setResponseText(event.target.value)
                        }
                        placeholder="Write a response to the student's revision request..."
                        className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm leading-6 outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={saving}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {saving ? (
                        <RefreshCw size={17} className="animate-spin" />
                      ) : (
                        <Save size={17} />
                      )}
                      {saving ? "Saving changes..." : "Save revision changes"}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
