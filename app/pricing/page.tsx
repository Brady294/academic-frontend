
import Link from "next/link";
import {
  Calculator,
  Clock,
  GraduationCap,
  FileText,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ClipboardList,
  Info,
} from "lucide-react";

const pricingFactors = [
  {
    icon: GraduationCap,
    title: "Academic Level",
    description:
      "Your academic level helps determine the applicable pricing category.",
  },
  {
    icon: FileText,
    title: "Work Size",
    description:
      "The number of pages or equivalent work size is considered when calculating your quotation.",
  },
  {
    icon: Clock,
    title: "Deadline",
    description:
      "Your requested delivery deadline affects the final quotation.",
  },
  {
    icon: ClipboardList,
    title: "Work Requirements",
    description:
      "Additional instructions and technical complexity may require an administrative review.",
  },
];

const pricingSteps = [
  {
    number: "01",
    title: "Provide Your Details",
    description:
      "Enter your academic level, deadline and assignment size.",
  },
  {
    number: "02",
    title: "Receive Your Quotation",
    description:
      "The server calculates your price using the applicable pricing rules.",
  },
  {
    number: "03",
    title: "Submit Your Order",
    description:
      "Provide your assignment instructions and supporting materials.",
  },
  {
    number: "04",
    title: "Complete Payment",
    description:
      "Follow the payment instructions provided with your order. The full quoted amount is due upfront.",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-900 pb-24 pt-40 text-white sm:pt-44">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">

            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-blue-100">
              Transparent Pricing
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Understand Your Academic Support Costs
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
              Get a quotation based on your academic level,
              assignment size and delivery deadline before
              submitting your order.
            </p>

            <Link
              href="/#pricing-calculator"
              className="mt-10 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Calculate Your Price
              <Calculator size={19} />
            </Link>

          </div>
        </div>
      </section>

      {/* Pricing factors */}

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
              How Pricing Works
            </span>

            <h2 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              What Determines Your Price?
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Every quotation is based on the requirements
              submitted for your particular assignment.
            </p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {pricingFactors.map((factor) => {
              const Icon = factor.icon;

              return (
                <article
                  key={factor.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={29} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {factor.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {factor.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing process */}

      <section className="bg-white py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our Quotation Process
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              From entering your assignment details to
              completing payment, the process is straightforward.
            </p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {pricingSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-7"
              >
                <span className="text-5xl font-extrabold text-blue-200">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Important payment information */}

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-5xl px-6">

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-7 sm:p-10">

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <ShieldCheck size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Payment Information
                </h2>

                <p className="mt-3 leading-8 text-slate-700">
                  The full quoted amount is payable upfront.
                  Payment instructions and available payment
                  methods are provided through your order.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "Review your quotation before proceeding.",
                    "Pay the full quoted amount.",
                    "Submit your payment confirmation through your account.",
                    "Your payment is subject to administrative verification.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-green-600"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <Info
              size={21}
              className="mt-0.5 shrink-0 text-orange-600"
            />

            <p className="text-sm leading-7 text-orange-900">
              Some technical and programming assignments require
              administrative review before a final quotation can
              be provided. In those cases, the price will be
              communicated after review.
            </p>
          </div>

        </div>
      </section>

      {/* Final CTA */}

      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 py-20 text-white">
        <div className="container mx-auto max-w-5xl px-6 text-center">

          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Get Your Quotation?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Submit your assignment requirements and receive
            a quotation based on your specific needs.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Submit Your Assignment
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}
