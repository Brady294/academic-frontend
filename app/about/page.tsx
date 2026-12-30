import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Target,
  ShieldCheck,
  Users,
  CheckCircle2,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Quality-Focused Support",
    description:
      "We focus on clear requirements, careful preparation and work that addresses each client's stated academic needs.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Service",
    description:
      "We value transparency, confidentiality and clear communication throughout the service process.",
  },
  {
    icon: Users,
    title: "Student-Centred Approach",
    description:
      "Every request is considered according to its subject, academic level, deadline and specific instructions.",
  },
];

const commitments = [
  "Clear communication about your requirements.",
  "Pricing based on the details of each request.",
  "An opportunity to review the requirements before work begins.",
  "Support when you need clarification about an order.",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white pb-20 pt-32">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-6 py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <BookOpen className="h-4 w-4" />
            About TopStudyTutor
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Academic Support Built Around Your Needs
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            TopStudyTutor provides academic support services designed
            around individual assignment requirements, subject areas and
            deadlines.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-blue-700">
              Who We Are
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              Support for Different Academic Challenges
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Academic assignments can involve extensive research,
              technical concepts, detailed instructions and demanding
              deadlines. Finding the right kind of support can make the
              process easier to manage.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              TopStudyTutor brings together a range of academic support
              services so that clients can submit their requirements,
              receive a quotation and communicate with the team about
              their requests.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Our approach is centred on understanding the assignment
              before determining the scope, price and delivery
              expectations.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-900 p-8 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-blue-300">
              <GraduationCap className="h-7 w-7" />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-white">
              Our Purpose
            </h3>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              To make accessing academic support more straightforward
              through clear requirements, transparent quotations and
              organised communication.
            </p>

            <div className="mt-8 border-t border-white/10 pt-7">
              <h4 className="font-semibold text-white">
                What matters to us
              </h4>

              <ul className="mt-5 space-y-4">
                {commitments.map((commitment) => (
                  <li
                    key={commitment}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" />
                    {commitment}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-700">
              Our Values
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              How We Approach Academic Support
            </h2>

            <p className="mt-5 text-base leading-7 text-slate-600">
              Our service approach is guided by three important
              principles.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl gap-7 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-50 px-8 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Find the Academic Support You Need
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Explore our services or submit your assignment requirements
            to get started.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Submit an Assignment
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/subjects"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              Browse Subjects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}