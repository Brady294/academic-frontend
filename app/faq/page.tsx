"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  MessageCircle,
} from "lucide-react";

const faqCategories = [
  {
    title: "Orders and Quotations",
    questions: [
      {
        question: "How do I place an order?",
        answer:
          "Click Order Now and complete the assignment submission form. Provide your academic level, subject, assignment instructions, deadline and any other relevant requirements. Your information will be used to assess the request and prepare a quotation.",
      },
      {
        question: "How is the price of an assignment determined?",
        answer:
          "Pricing depends on factors such as academic level, assignment size, deadline, subject complexity and the specific requirements. The quotation is based on the information submitted.",
      },
      {
        question: "Can I request a quotation before making payment?",
        answer:
          "Yes. Submit your assignment details first so that the request can be reviewed and a quotation provided. Payment should follow the confirmed quotation.",
      },
      {
        question: "Can I submit a technical or programming assignment?",
        answer:
          "Yes. Technical and programming requests can be submitted through the order form. These requests may require additional review before a quotation is confirmed.",
      },
    ],
  },
  {
    title: "Payments",
    questions: [
      {
        question: "How much do I need to pay before work begins?",
        answer:
          "The full quoted amount is payable upfront. Work does not move into progress until the payment has been reviewed and approved by the administration team.",
      },
      {
        question: "What happens after I make a payment?",
        answer:
          "After making payment using an available payment method, return to your order and submit your payment confirmation. The administration team will verify the payment before approving it.",
      },
      {
        question: "How long does payment verification take?",
        answer:
          "Payment verification is handled by the administration team. Processing time may depend on the payment method and the availability of the payment confirmation in the relevant account records.",
      },
      {
        question: "What if my payment is not approved?",
        answer:
          "If a payment cannot be verified, contact support or check your order for further instructions. The order will not proceed until the payment issue has been resolved.",
      },
    ],
  },
  {
    title: "Deadlines and Delivery",
    questions: [
      {
        question: "Can I request an urgent assignment?",
        answer:
          "You can submit an urgent request by selecting your required deadline in the order form. The team will assess whether the requested deadline can be accommodated.",
      },
      {
        question: "How will I receive my completed work?",
        answer:
          "Order updates and delivery information are provided through your account and the order management process. Check your dashboard for updates relating to your request.",
      },
      {
        question: "Can I track my order?",
        answer:
          "Yes. Sign in to your account and open your dashboard to review your submitted orders and their current statuses.",
      },
    ],
  },
  {
    title: "Revisions and Support",
    questions: [
      {
        question: "Can I request changes to delivered work?",
        answer:
          "If delivered work does not address the original agreed requirements, contact support and provide clear details of the changes needed. Requests will be reviewed against the original instructions and applicable service terms.",
      },
      {
        question: "What should I do if I submitted incorrect instructions?",
        answer:
          "Contact support as soon as possible. Changes to the original requirements may affect the quotation, scope or delivery deadline.",
      },
      {
        question: "How can I contact the support team?",
        answer:
          "You can reach the support team by email at support@topstudytutor.com or by telephone at +1 (863) 855 - 3283.",
      },
    ],
  },
];

export default function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-white pb-20 pt-32">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-6 py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <CircleHelp className="h-4 w-4" />
            Help Centre
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Find answers to common questions about submitting assignments,
            quotations, payments, delivery and getting support.
          </p>

          <Link
            href="/submit"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Place an Order
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-12">
          {faqCategories.map((category) => (
            <div key={category.title}>
              <h2 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                {category.title}
              </h2>

              <div className="space-y-3">
                {category.questions.map((item) => {
                  const questionId = `${category.title}-${item.question}`;
                  const isOpen = openQuestion === questionId;

                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : questionId)
                        }
                        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition-colors hover:bg-slate-50 sm:px-6"
                      >
                        <span className="text-sm font-semibold leading-6 text-slate-900 sm:text-base">
                          {item.question}
                        </span>

                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 px-5 pb-5 pt-4 sm:px-6">
                          <p className="text-sm leading-7 text-slate-600">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 px-8 py-12 text-center sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <MessageCircle className="h-7 w-7" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
            Still Have Questions?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Contact our support team if you need clarification or
            assistance with an order.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Contact Support
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}