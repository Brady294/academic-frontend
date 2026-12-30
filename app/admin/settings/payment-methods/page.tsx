"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Banknote,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from "lucide-react";

import api from "@/lib/axios";
import {
  PaymentMethod,
  PaymentMethodPayload,
} from "@/services/paymentService";

const EMPTY_FORM: PaymentMethodPayload = {
  method_code: "",
  display_name: "",
  recipient_name: "",
  recipient_phone: "",
  account_details: "",
  instructions: "",
  is_active: true,
  sort_order: 0,
};

function getErrorMessage(error: unknown, fallback: string) {
  const axiosError = error as {
    response?: {
      data?: {
        error?: string;
        message?: string;
      };
    };
    message?: string;
  };

  return (
    axiosError.response?.data?.error ||
    axiosError.response?.data?.message ||
    axiosError.message ||
    fallback
  );
}

export default function AdminPaymentMethodsPage() {
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [form, setForm] = useState<PaymentMethodPayload>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deactivatingId, setDeactivatingId] = useState<number | null>(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadMethods = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/order-payments/methods");

      setMethods(response.data?.payment_methods ?? []);
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, "Unable to load payment methods.")
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMethods();
  }, [loadMethods]);

  function updateField<K extends keyof PaymentMethodPayload>(
    field: K,
    value: PaymentMethodPayload[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setEditingId(null);
  }

  function startEditing(method: PaymentMethod) {
    setEditingId(method.id);

    setForm({
      method_code: method.method_code,
      display_name: method.display_name,
      recipient_name: method.recipient_name ?? "",
      recipient_phone: method.recipient_phone ?? "",
      account_details: method.account_details ?? "",
      instructions: method.instructions,
      is_active: method.is_active,
      sort_order: method.sort_order,
    });

    setError("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setMessage("");

    if (
      !form.method_code.trim() ||
      !form.display_name.trim() ||
      !form.instructions.trim()
    ) {
      setError(
        "Method code, display name and payment instructions are required."
      );
      return;
    }

    const payload: PaymentMethodPayload = {
      method_code: form.method_code.trim().toLowerCase(),
      display_name: form.display_name.trim(),
      recipient_name: form.recipient_name?.trim() || null,
      recipient_phone: form.recipient_phone?.trim() || null,
      account_details: form.account_details?.trim() || null,
      instructions: form.instructions.trim(),
      is_active: Boolean(form.is_active),
      sort_order: Number(form.sort_order ?? 0),
    };

    try {
      setSaving(true);

      if (editingId !== null) {
        await api.put(
          `/order-payments/admin/methods/${editingId}`,
          payload
        );

        setMessage("Payment method updated successfully.");
      } else {
        await api.post(
          "/order-payments/admin/methods",
          payload
        );

        setMessage("Payment method created successfully.");
      }

      resetForm();
      await loadMethods();
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, "Unable to save payment method.")
      );
    } finally {
      setSaving(false);
    }
  }

  async function deactivateMethod(method: PaymentMethod) {
    const confirmed = window.confirm(
      `Deactivate "${method.display_name}"? Students will no longer be able to select it for new payment claims.`
    );

    if (!confirmed) return;

    try {
      setDeactivatingId(method.id);
      setError("");
      setMessage("");

      await api.delete(
        `/order-payments/admin/methods/${method.id}`
      );

      setMessage(`${method.display_name} was deactivated.`);
      await loadMethods();

      if (editingId === method.id) {
        resetForm();
      }
    } catch (err: unknown) {
      setError(
        getErrorMessage(err, "Unable to deactivate payment method.")
      );
    } finally {
      setDeactivatingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-5 md:p-8">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Banknote size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Payment Methods
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage the payment instructions displayed to students.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {message && (
        <div
          role="status"
          className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
        >
          {message}
        </div>
      )}

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">
              {editingId !== null
                ? "Edit Payment Method"
                : "Add Payment Method"}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Enter the recipient details and instructions students need
              to complete a transfer.
            </p>
          </div>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              <X size={14} />
              Cancel edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="method-code"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Method code
              </label>
              <input
                id="method-code"
                type="text"
                value={form.method_code}
                onChange={(event) =>
                  updateField("method_code", event.target.value)
                }
                placeholder="e.g. mpesa"
                required
                disabled={editingId !== null}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
              />
              <p className="mt-1 text-xs text-gray-400">
                Use a unique identifier without spaces.
              </p>
            </div>

            <div>
              <label
                htmlFor="display-name"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Display name
              </label>
              <input
                id="display-name"
                type="text"
                value={form.display_name}
                onChange={(event) =>
                  updateField("display_name", event.target.value)
                }
                placeholder="e.g. M-Pesa"
                required
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="recipient-name"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Recipient name
              </label>
              <input
                id="recipient-name"
                type="text"
                value={form.recipient_name ?? ""}
                onChange={(event) =>
                  updateField("recipient_name", event.target.value)
                }
                placeholder="Account recipient"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="recipient-phone"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Recipient phone
              </label>
              <input
                id="recipient-phone"
                type="text"
                value={form.recipient_phone ?? ""}
                onChange={(event) =>
                  updateField("recipient_phone", event.target.value)
                }
                placeholder="e.g. +254..."
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="sort-order"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Display order
              </label>
              <input
                id="sort-order"
                type="number"
                value={form.sort_order ?? 0}
                onChange={(event) =>
                  updateField("sort_order", Number(event.target.value))
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                id="method-active"
                type="checkbox"
                checked={Boolean(form.is_active)}
                onChange={(event) =>
                  updateField("is_active", event.target.checked)
                }
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label
                htmlFor="method-active"
                className="text-sm font-medium text-gray-700"
              >
                Active and available to students
              </label>
            </div>
          </div>

          <div>
            <label
              htmlFor="account-details"
              className="mb-1.5 block text-sm font-semibold text-gray-700"
            >
              Account details
            </label>
            <textarea
              id="account-details"
              rows={2}
              value={form.account_details ?? ""}
              onChange={(event) =>
                updateField("account_details", event.target.value)
              }
              placeholder="Account number or additional recipient details"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="payment-instructions"
              className="mb-1.5 block text-sm font-semibold text-gray-700"
            >
              Payment instructions
            </label>
            <textarea
              id="payment-instructions"
              rows={4}
              value={form.instructions}
              onChange={(event) =>
                updateField("instructions", event.target.value)
              }
              placeholder="Explain how the student should send payment."
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <Loader2 size={17} className="animate-spin" />
              ) : editingId !== null ? (
                <Save size={17} />
              ) : (
                <Plus size={17} />
              )}
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Save Changes"
                  : "Add Payment Method"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
                className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-60"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">
              Configured Payment Methods
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Active methods are displayed to students when they view an order.
            </p>
          </div>

          <button
            type="button"
            onClick={loadMethods}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-60"
          >
            <RefreshCw
              size={14}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 p-10 text-sm text-gray-500">
            <Loader2 size={18} className="animate-spin" />
            Loading payment methods...
          </div>
        ) : methods.length === 0 ? (
          <div className="p-10 text-center">
            <Banknote className="mx-auto h-9 w-9 text-gray-300" />
            <p className="mt-3 text-sm font-semibold text-gray-700">
              No payment methods configured
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Add a payment method using the form above.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {methods.map((method) => (
              <div
                key={method.id}
                className="flex flex-col justify-between gap-4 p-5 md:flex-row md:items-start"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-gray-900">
                      {method.display_name}
                    </h3>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        method.is_active
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {method.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-gray-400">
                    Code: {method.method_code} · Display order:{" "}
                    {method.sort_order}
                  </p>

                  {method.recipient_name && (
                    <p className="mt-3 text-sm text-gray-700">
                      Recipient: {method.recipient_name}
                    </p>
                  )}

                  {method.recipient_phone && (
                    <p className="mt-1 text-sm text-gray-700">
                      Phone: {method.recipient_phone}
                    </p>
                  )}

                  {method.account_details && (
                    <p className="mt-1 whitespace-pre-wrap text-sm text-gray-700">
                      {method.account_details}
                    </p>
                  )}

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                    {method.instructions}
                  </p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => startEditing(method)}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  {method.is_active && (
                    <button
                      type="button"
                      onClick={() => deactivateMethod(method)}
                      disabled={deactivatingId === method.id}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
                    >
                      {deactivatingId === method.id ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Trash2 size={14} />
                      )}
                      Deactivate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}