import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  ClipboardList,
} from "lucide-react";

const contactMethods = [
  {
    title: "Email Support",
    description:
      "Send us your questions, assignment requirements or support requests.",
    value: "support@topstudytutor.com",
    href: "mailto:support@topstudytutor.com",
    icon: Mail,
    action: "Send an email",
  },
  {
    title: "Phone Support",
    description:
      "Contact our support team directly for assistance with our services.",
    value: "+1 (863) 855 - 3283",
    href: "tel:+18638553283",
    icon: Phone,
    action: "Call us",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white pb-20 pt-32">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-6 py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <MessageCircle className="h-4 w-4" />
            We're Here to Help
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Contact TopStudyTutor
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Have a question about our academic services or need assistance
            with an order? Contact our support team using the details below.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {contactMethods.map((method) => {
            const Icon = method.icon;

            return (
              <div
                key={method.title}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon className="h-7 w-7" />
                </div>

                <h2 className="mt-6 text-xl font-bold text-slate-900">
                  {method.title}
                </h2>

                <p className="mt-3 min-h-[56px] text-sm leading-7 text-slate-600">
                  {method.description}
                </p>

                <a
                  href={method.href}
                  className="mt-5 inline-block break-all text-base font-semibold text-blue-700 transition-colors hover:text-blue-900"
                >
                  {method.value}
                </a>

                <div className="mt-7">
                  <a
                    href={method.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition-colors hover:text-blue-700"
                  >
                    {method.action}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-5xl rounded-2xl border border-slate-200 bg-slate-50 p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
              <MapPin className="h-6 w-6" />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Our Location
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Delaware, United States
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-900 px-8 py-12 text-center sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <ClipboardList className="h-7 w-7" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
            Ready to Submit Your Assignment?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Provide your assignment details and receive a quotation based
            on your academic level, deadline and requirements.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Order Now
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}