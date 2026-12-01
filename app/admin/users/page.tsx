
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Users,
  UserRound,
  ShieldCheck,
  Shield,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  GraduationCap,
  MapPin,
  CalendarDays,
  X,
  AlertCircle,
} from "lucide-react";

import api from "@/lib/axios";

type AdminUser = {
  id: number;
  name: string | null;
  email: string;
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  country: string | null;
  timezone: string | null;
  university: string | null;
  academic_level: string | null;
  avatar: string | null;
  is_admin: boolean;
  is_verified: boolean;
  created_at: string;
};

type UsersResponse = {
  success: boolean;
  users: AdminUser[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  error?: string;
};

type RoleFilter = "all" | "student" | "admin";

const PAGE_SIZE = 10;

function getDisplayName(user: AdminUser) {
  const fullName = [user.first_name, user.last_name]
    .filter(Boolean)
    .join(" ")
    .trim();

  return fullName || user.name || "Unnamed user";
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "U";
}

function formatDate(value: string) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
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
    "Unable to load users. Please try again."
  );
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<RoleFilter>("all");
  const [page, setPage] = useState(1);

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Debounce the search field before requesting the API.
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 350);

    return () => window.clearTimeout(timeout);
  }, [searchInput]);

  const loadUsers = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      try {
        const response = await api.get<UsersResponse>("/admin/users", {
          params: {
            page,
            limit: PAGE_SIZE,
            search,
            role,
          },
        });

        const data = response.data;

        if (!data.success) {
          throw new Error(data.error || "Unable to load users.");
        }

        setUsers(Array.isArray(data.users) ? data.users : []);
        setTotalUsers(data.pagination?.total ?? 0);
        setTotalPages(Math.max(data.pagination?.totalPages ?? 1, 1));
      } catch (err) {
        setError(getErrorMessage(err));
        setUsers([]);
        setTotalUsers(0);
        setTotalPages(1);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [page, search, role]
  );

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const firstRecord = totalUsers === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const lastRecord = Math.min(page * PAGE_SIZE, totalUsers);

  const pageNumbers = useMemo(() => {
    const start = Math.max(1, Math.min(page - 2, totalPages - 4));
    const end = Math.min(totalPages, start + 4);

    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index
    );
  }, [page, totalPages]);

  const handleRoleChange = (nextRole: RoleFilter) => {
    setRole(nextRole);
    setPage(1);
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearch("");
    setPage(1);
  };

  return (
    <div className="min-h-screen space-y-6 bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Users size={16} />
            <span>Administration</span>
            <span>/</span>
            <span className="text-slate-700">Users</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Users
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View and manage student and administrator accounts.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadUsers(true)}
          disabled={loading || refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Matching users
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {loading ? "—" : totalUsers.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Based on current search and role filter
              </p>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Current page
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {loading ? "—" : users.length}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Accounts displayed on this page
              </p>
            </div>
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <UserRound size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total pages
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {loading ? "—" : totalPages}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {PAGE_SIZE} accounts per page
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <ShieldCheck size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search by name, email, phone or ID..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-10 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
            />

            {searchInput && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm font-medium text-slate-500">
              Role:
            </span>

            {(
              [
                ["all", "All users"],
                ["student", "Students"],
                ["admin", "Administrators"],
              ] as [RoleFilter, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => handleRoleChange(value)}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  role === value
                    ? "bg-blue-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {(search || role !== "all") && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>Active filters:</span>

            {search && (
              <span className="rounded-full bg-blue-50 px-2.5 py-1 font-medium text-blue-700">
                Search: {search}
              </span>
            )}

            {role !== "all" && (
              <span className="rounded-full bg-violet-50 px-2.5 py-1 font-medium capitalize text-violet-700">
                {role}
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                clearSearch();
                setRole("all");
              }}
              className="font-semibold text-slate-600 underline underline-offset-2 hover:text-slate-900"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Could not load users</p>
            <p className="mt-1">{error}</p>
          </div>
          <button
            type="button"
            onClick={() => loadUsers(true)}
            className="shrink-0 font-semibold underline underline-offset-2"
          >
            Retry
          </button>
        </div>
      )}

      {/* Users table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-1 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              User accounts
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Account information returned by the admin users service.
            </p>
          </div>

          {!loading && (
            <p className="text-xs font-medium text-slate-500">
              Showing {firstRecord}–{lastRecord} of {totalUsers}
            </p>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80">
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  User
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Contact
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Academic profile
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Role
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Verification
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Joined
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index}>
                    {Array.from({ length: 6 }).map((__, cell) => (
                      <td key={cell} className="px-5 py-5">
                        <div className="h-4 w-28 animate-pulse rounded bg-slate-100" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <Users size={23} />
                    </div>
                    <p className="mt-4 font-semibold text-slate-800">
                      No users found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or role filter.
                    </p>
                    {(search || role !== "all") && (
                      <button
                        type="button"
                        onClick={() => {
                          clearSearch();
                          setRole("all");
                        }}
                        className="mt-3 text-sm font-semibold text-blue-600 hover:text-blue-700"
                      >
                        Clear filters
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const displayName = getDisplayName(user);

                  return (
                    <tr
                      key={user.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      {/* User */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {user.avatar ? (
                            <img
                              src={user.avatar}
                              alt={displayName}
                              className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                              {getInitials(displayName)}
                            </div>
                          )}

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900">
                              {displayName}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">
                              ID: {user.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-5 py-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-sm text-slate-700">
                            <Mail size={14} className="shrink-0 text-slate-400" />
                            <span className="max-w-[210px] truncate">
                              {user.email || "—"}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <Phone size={13} className="shrink-0 text-slate-400" />
                            <span>{user.phone || "No phone provided"}</span>
                          </div>
                        </div>
                      </td>

                      {/* Academic profile */}
                      <td className="px-5 py-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-sm text-slate-700">
                            <GraduationCap
                              size={15}
                              className="shrink-0 text-slate-400"
                            />
                            <span className="max-w-[180px] truncate">
                              {user.university || "Not specified"}
                            </span>
                          </div>

                          <p className="pl-[23px] text-xs text-slate-500">
                            {user.academic_level || "Level not specified"}
                          </p>

                          {user.country && (
                            <div className="flex items-center gap-1.5 pl-[23px] text-xs text-slate-400">
                              <MapPin size={12} />
                              {user.country}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Role */}
                      <td className="px-5 py-4">
                        {user.is_admin ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">
                            <Shield size={13} />
                            Admin
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                            <UserRound size={13} />
                            Student
                          </span>
                        )}
                      </td>

                      {/* Verification */}
                      <td className="px-5 py-4">
                        {user.is_verified ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                            <ShieldCheck size={13} />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                            <AlertCircle size={13} />
                            Unverified
                          </span>
                        )}
                      </td>

                      {/* Joined */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-600">
                          <CalendarDays
                            size={14}
                            className="text-slate-400"
                          />
                          {formatDate(user.created_at)}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            {loading
              ? "Loading user records..."
              : totalUsers === 0
                ? "No records to display"
                : `Showing ${firstRecord}–${lastRecord} of ${totalUsers} users`}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(current - 1, 1))}
              disabled={page <= 1 || loading}
              aria-label="Previous page"
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              <span className="hidden sm:inline">Previous</span>
            </button>

            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                disabled={loading}
                aria-current={page === pageNumber ? "page" : undefined}
                className={`h-9 min-w-9 rounded-lg px-2.5 text-sm font-semibold transition ${
                  page === pageNumber
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {pageNumber}
              </button>
            ))}

            <button
              type="button"
              onClick={() =>
                setPage((current) => Math.min(current + 1, totalPages))
              }
              disabled={page >= totalPages || loading}
              aria-label="Next page"
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
