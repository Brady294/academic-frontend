import Link from "next/link";
import { ArrowLeft, RefreshCcw } from "lucide-react";

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-white pb-20 pt-32">
      <section className="bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="container mx-auto max-w-5xl px-6 py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="mt-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <RefreshCcw className="h-7 w-7" />
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Refund Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            This policy explains how refund requests relating to
            TopStudyTutor orders are reviewed and handled.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Effective date: December 30, 2026
          </p>
        </div>
      </section>

      <article className="container mx-auto max-w-5xl px-6 py-14">
        <div className="space-y-10 text-sm leading-8 text-slate-600 sm:text-base">
          <section>
            <h2 className="text-xl font-bold text-slate-900">
              1. Introduction
            </h2>
            <p className="mt-3">
              TopStudyTutor aims to handle payment and refund requests
              fairly and transparently. This policy describes the
              circumstances in which a refund may be considered and
              the process for requesting one.
            </p>
            <p className="mt-3">
              Each request is reviewed according to the order details,
              payment records, work status and applicable consumer
              protection requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              2. Full Upfront Payment
            </h2>
            <p className="mt-3">
              The full quoted amount is payable before an order is
              approved for work to begin. Payment must be verified
              by the administration team before the order proceeds.
            </p>
            <p className="mt-3">
              Submitting payment confirmation does not itself
              constitute payment approval.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              3. Circumstances in Which a Refund May Be Considered
            </h2>
            <p className="mt-3">
              A refund request may be considered in circumstances
              including:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                A verified payment was received but the order was
                not accepted.
              </li>
              <li>
                A payment was duplicated or an incorrect amount
                was received.
              </li>
              <li>
                The service cannot be provided after payment.
              </li>
              <li>
                There is a material failure to meet the agreed
                service requirements that cannot reasonably be
                resolved through an appropriate correction.
              </li>
              <li>
                A refund is otherwise required under applicable law.
              </li>
            </ul>
            <p className="mt-3">
              These circumstances do not automatically guarantee
              a refund. Each request is subject to review.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              4. Work Already in Progress or Completed
            </h2>
            <p className="mt-3">
              Where work has already started or has been completed,
              the administration team may consider the work performed,
              resources committed, original instructions and the
              nature of the complaint when reviewing a refund request.
            </p>
            <p className="mt-3">
              A concern about delivered work should first be
              communicated to support with details of the original
              requirements and the specific issue.
            </p>
            <p className="mt-3">
              Where appropriate, a correction or revision may be
              considered before a refund decision is made.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              5. Cancellations
            </h2>
            <p className="mt-3">
              If you wish to cancel an order, contact support as soon
              as possible and provide your order details.
            </p>
            <p className="mt-3">
              Cancellation requests are reviewed according to the
              stage of the order, whether work has started, and any
              applicable obligations. Cancellation does not
              automatically guarantee a full refund.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              6. Non-Refundable Circumstances
            </h2>
            <p className="mt-3">
              A refund may not be available where:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                The service has been delivered in accordance with
                the agreed requirements.
              </li>
              <li>
                The complaint is based on requirements that were
                not included in the original order.
              </li>
              <li>
                The requested changes represent a substantially
                different assignment or additional scope.
              </li>
              <li>
                The user supplied inaccurate or incomplete
                information that materially affected the service.
              </li>
            </ul>
            <p className="mt-3">
              This section does not override any refund rights
              provided by applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              7. How to Request a Refund
            </h2>
            <p className="mt-3">
              To request a refund, contact our support team and
              provide:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Your registered name and email address.</li>
              <li>The relevant order number.</li>
              <li>Payment details or available confirmation.</li>
              <li>The reason for requesting a refund.</li>
              <li>
                Any relevant supporting information or attachments.
              </li>
            </ul>
            <p className="mt-3">
              Send your request to{" "}
              <a
                href="mailto:support@topstudytutor.com"
                className="font-semibold text-blue-700 hover:underline"
              >
                support@topstudytutor.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              8. Review and Processing
            </h2>
            <p className="mt-3">
              The administration team will review the submitted
              information and may request additional details before
              making a decision.
            </p>
            <p className="mt-3">
              If a refund is approved, the amount and payment
              arrangements will be communicated to the customer.
              Processing time may depend on the original payment
              method and the relevant financial service provider.
            </p>
            <p className="mt-3">
              We do not guarantee a specific processing period
              before the payment method and refund circumstances
              have been reviewed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              9. Incorrect or Duplicate Payments
            </h2>
            <p className="mt-3">
              If you believe you made a duplicate payment or paid
              an incorrect amount, contact support promptly.
              The administration team will compare the submitted
              information with available payment records.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              10. Contact Information
            </h2>
            <p className="mt-3">
              For refund questions or requests, contact:
            </p>
            <div className="mt-4 rounded-xl bg-slate-50 p-5">
              <p className="font-semibold text-slate-900">
                TopStudyTutor
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:support@topstudytutor.com"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  support@topstudytutor.com
                </a>
              </p>
              <p>Phone: +1 (863) 855 - 3283</p>
              <p>Location: Delaware, United States</p>
            </div>
          </section>
        </div>

        <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <h2 className="font-bold text-slate-900">
            Need help with an order?
          </h2>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            Contact the support team if you have a payment concern,
            cancellation request or question about a refund.
          </p>

          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            Contact Support
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </main>
  );
}