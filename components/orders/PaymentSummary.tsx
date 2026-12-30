
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BadgeDollarSign,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Loader2,
  Wallet,
} from "lucide-react";

import { Order, PaymentClaim, PaymentMethod } from "@/types/order";
import {
  getOrderPaymentInfo,
  submitPaymentClaim,
} from "@/services/paymentService";
import { getClientCurrency } from "@/services/orderService";

interface Props {
  order: Order;
}

function formatCurrency(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export default function PaymentSummary({ order }: Props) {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [latestClaim, setLatestClaim] = useState<PaymentClaim | null>(null);
  const [selectedMethod, setSelectedMethod] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  const [localAmount, setLocalAmount] = useState<number | null>(null);
  const [localCurrency, setLocalCurrency] = useState("USD");

  const total = Number(order.budget ?? 0);

  const isAwaitingQuote =
    order.pricing_status === "pending_review" ||
    order.budget === null ||
    !Number.isFinite(total) ||
    total <= 0;

  const loadPaymentInfo = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const currency = getClientCurrency();
      const response = await getOrderPaymentInfo(order.id, currency);

      setPaymentMethods(response.payment_methods ?? []);
      setLatestClaim(response.latest_claim ?? null);

      if (response.latest_claim?.payment_method) {
        setSelectedMethod(response.latest_claim.payment_method);
      }

      const convertedAmount =
        response.order?.amount_due_local ??
        response.amount_due_local ??
        null;

      const convertedCurrency =
        response.order?.local_currency ??
        response.local_currency ??
        currency;

      if (
        convertedCurrency &&
        convertedCurrency.toUpperCase() !== "KES" &&
        convertedCurrency.toUpperCase() !== "USD" &&
        convertedAmount !== null &&
        Number.isFinite(Number(convertedAmount))
      ) {
        setLocalAmount(Number(convertedAmount));
        setLocalCurrency(convertedCurrency.toUpperCase());
      } else {
        setLocalAmount(null);
        setLocalCurrency("USD");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to load payment information.";

      setError(message);
    } finally {
      setLoading(false);
    }
  }, [order.id]);

  useEffect(() => {
    loadPaymentInfo();
  }, [loadPaymentInfo]);

  const handleSubmitClaim = async () => {
    if (!selectedMethod) {
      setError("Select a payment method before confirming payment.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const response = await submitPaymentClaim(order.id, {
        payment_method: selectedMethod,
      });

      if (response.claim) {
        setLatestClaim(response.claim);
      } else {
        await loadPaymentInfo();
      }

      setSuccess(
        "Your payment confirmation has been submitted. Your order will remain pending until an admin verifies the payment."
      );

      setShowPaymentDetails(false);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to submit your payment confirmation.";

      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const claimPending = latestClaim?.status === "pending";
  const claimApproved = latestClaim?.status === "approved";
  const claimRejected = latestClaim?.status === "rejected";

  const paymentStatus = claimApproved
    ? "Payment Approved"
    : claimPending
      ? "Awaiting Admin Verification"
      : claimRejected
        ? "Payment Claim Rejected"
        : "Awaiting Payment";

  const canSubmitClaim =
    !isAwaitingQuote &&
    !claimPending &&
    !claimApproved &&
    paymentMethods.length > 0;

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-5 py-4">
        <h2 className="text-lg font-bold text-gray-900">Payment</h2>

        <p className="mt-1 text-sm text-gray-500">
          Payment information and verification status for this order.
        </p>
      </div>

      <div className="space-y-4 p-5">
        {isAwaitingQuote ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <BadgeDollarSign
                size={22}
                className="mt-0.5 text-amber-600"
              />

              <div>
                <p className="font-semibold text-amber-900">
                  Awaiting Your Quote
                </p>

                <p className="mt-1 text-sm text-amber-800">
                  This order requires admin pricing. Payment details will
                  become available after the final price has been set.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-5 text-white">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-blue-100">
                    Total Amount Due
                  </p>

                  <h3 className="mt-2 text-3xl font-bold">
                    {localAmount !== null
                      ? formatCurrency(localAmount, localCurrency)
                      : formatCurrency(total, "USD")}
                  </h3>

                  {localAmount !== null && (
                    <p className="mt-2 text-xs text-blue-100">
                      Base price: {formatCurrency(total, "USD")}
                    </p>
                  )}

                  {localAmount === null && (
                    <p className="mt-1 text-xs text-blue-100">
                      USD
                    </p>
                  )}
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20">
                  <BadgeDollarSign size={24} />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                  <Wallet size={18} className="text-blue-600" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    Payment Requirement
                  </p>

                  <p className="font-semibold text-gray-900">
                    Full payment upfront
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    The full quoted amount is due before work begins.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        <div className="rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  claimApproved
                    ? "bg-green-100"
                    : claimRejected
                      ? "bg-red-100"
                      : "bg-amber-100"
                }`}
              >
                <CheckCircle2
                  size={18}
                  className={
                    claimApproved
                      ? "text-green-600"
                      : claimRejected
                        ? "text-red-600"
                        : "text-amber-600"
                  }
                />
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Payment Status
                </p>

                <p className="font-semibold text-gray-900">
                  {isAwaitingQuote ? "Not Yet Available" : paymentStatus}
                </p>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                claimApproved
                  ? "bg-green-100 text-green-700"
                  : claimRejected
                    ? "bg-red-100 text-red-700"
                    : "bg-amber-100 text-amber-700"
              }`}
            >
              {isAwaitingQuote
                ? "Unpriced"
                : claimApproved
                  ? "Approved"
                  : claimPending
                    ? "Under Review"
                    : claimRejected
                      ? "Rejected"
                      : "Unpaid"}
            </span>
          </div>

          {claimRejected && latestClaim?.review_note && (
            <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              <p className="font-semibold">Admin review note</p>
              <p className="mt-1">{latestClaim.review_note}</p>
            </div>
          )}

          {claimPending && (
            <p className="mt-3 text-sm text-amber-700">
              Your payment confirmation has been received. An admin must
              verify the payment before your order can move into progress.
            </p>
          )}

          {claimApproved && (
            <p className="mt-3 text-sm text-green-700">
              Your payment has been verified by an admin.
            </p>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-4 text-sm text-gray-500">
            <Loader2 size={18} className="animate-spin" />
            Loading payment information...
          </div>
        ) : (
          <>
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
              >
                {success}
              </div>
            )}

            {canSubmitClaim && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setShowPaymentDetails((current) => !current)
                  }
                  className="flex w-full items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <span className="flex items-center gap-2">
                    <CreditCard size={18} />
                    View Payment Instructions
                  </span>

                  <ChevronDown
                    size={18}
                    className={`transition-transform ${
                      showPaymentDetails ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showPaymentDetails && (
                  <div className="space-y-4 rounded-xl border border-gray-200 p-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Payment Methods
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Select the method you used to send your payment.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {paymentMethods.map((method) => (
                        <label
                          key={method.id}
                          className={`block cursor-pointer rounded-xl border p-4 transition ${
                            selectedMethod === method.method_code
                              ? "border-blue-500 bg-blue-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              name={`payment-method-${order.id}`}
                              value={method.method_code}
                              checked={
                                selectedMethod === method.method_code
                              }
                              onChange={() =>
                                setSelectedMethod(method.method_code)
                              }
                              className="mt-1"
                            />

                            <div className="min-w-0 flex-1">
                              <p className="font-semibold text-gray-900">
                                {method.display_name}
                              </p>

                              {method.recipient_name && (
                                <p className="mt-1 text-sm text-gray-600">
                                  Recipient: {method.recipient_name}
                                </p>
                              )}

                              {method.recipient_phone && (
                                <p className="mt-1 text-sm text-gray-600">
                                  Phone: {method.recipient_phone}
                                </p>
                              )}

                              {method.account_details && (
                                <p className="mt-1 whitespace-pre-wrap text-sm text-gray-600">
                                  {method.account_details}
                                </p>
                              )}

                              <p className="mt-2 whitespace-pre-wrap text-sm text-gray-700">
                                {method.instructions}
                              </p>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>

                    <p className="text-xs text-gray-500">
                      Send the full amount using the selected payment
                      method. Do not submit this confirmation until you
                      have completed the transfer.
                    </p>

                    <button
                      type="button"
                      onClick={handleSubmitClaim}
                      disabled={!selectedMethod || submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={18} />
                          I Have Paid
                        </>
                      )}
                    </button>
                  </div>
                )}
              </>
            )}

            {paymentMethods.length === 0 &&
              !isAwaitingQuote &&
              !claimPending &&
              !claimApproved && (
                <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                  Payment instructions are not currently available.
                  Please contact the admin.
                </p>
              )}
          </>
        )}
      </div>
    </section>
  );
}
