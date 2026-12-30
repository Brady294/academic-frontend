
import Link from "next/link";
import {
  BookOpen,
  FileText,
  GraduationCap,
  Search,
  PencilLine,
  Laptop,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  ClipboardCheck,
} from "lucide-react";

const services = [
  {
    id: "essay-writing",
    icon: FileText,
    title: "Essay Writing Assistance",
    description:
      "Get structured support with essays, from understanding the question and developing a thesis to organizing arguments and improving academic presentation.",
    features: [
      "Essay planning and outlining",
      "Argument development",
      "Academic structure and formatting",
      "Referencing and citation guidance",
    ],
  },
  {
    id: "research-papers",
    icon: Search,
    title: "Research Paper Assistance",
    description:
      "Receive guidance throughout the research process, including topic development, literature reviews, research methods and academic presentation.",
    features: [
      "Research topic development",
      "Literature review guidance",
      "Research methodology support",
      "Data interpretation and presentation",
    ],
  },
  {
    id: "dissertations",
    icon: BookOpen,
    title: "Dissertation Support",
    description:
      "Get structured academic support at different stages of your dissertation or thesis, from proposal development to final editing.",
    features: [
      "Proposal development guidance",
      "Chapter organization",
      "Literature review support",
      "Academic editing and proofreading",
    ],
  },
  {
    id: "online-classes",
    icon: Laptop,
    title: "Online Learning Support",
    description:
      "Improve your understanding of challenging subjects through personalized online academic guidance and learning support.",
    features: [
      "Subject explanations",
      "One-on-one learning support",
      "Concept clarification",
      "Study planning and preparation",
    ],
  },
  {
    id: "editing-proofreading",
    icon: PencilLine,
    title: "Editing & Proofreading",
    description:
      "Improve the clarity, readability and presentation of your academic documents while preserving your intended meaning and ideas.",
    features: [
      "Grammar and spelling corrections",
      "Sentence structure improvements",
      "Academic language refinement",
      "Formatting and consistency checks",
    ],
  },
  {
    id: "academic-tutoring",
    icon: GraduationCap,
    title: "Academic Tutoring",
    description:
      "Get personalized assistance to strengthen your knowledge, understand difficult concepts and build confidence in your studies.",
    features: [
      "Personalized academic guidance",
      "Subject-specific explanations",
      "Problem-solving support",
      "Exam and assessment preparation",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Choose Your Service",
    description:
      "Select the academic service that matches your requirements.",
  },
  {
    number: "02",
    title: "Submit Your Details",
    description:
      "Provide your instructions, academic level, deadline and supporting materials.",
  },
  {
    number: "03",
    title: "Receive Your Quote",
    description:
      "Review the price and payment instructions before proceeding.",
  },
  {
    number: "04",
    title: "Get Academic Support",
    description:
      "Follow your order and communicate with the support team through your account.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-900 pb-24 pt-40 text-white sm:pt-44">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-blue-100">
              Our Academic Services
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Academic Support Designed Around Your Needs
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
              From essay guidance and research support to tutoring,
              editing and dissertation assistance, explore the services
              available through TopStudyTutor.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-600"
              >
                Get Started
                <ArrowRight size={19} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
              What We Offer
            </span>

            <h2 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Explore Our Academic Services
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Choose from a range of academic support services
              covering different subjects, learning needs and
              academic requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-32 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl sm:p-8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={29} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-green-600"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/submit"
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-800"
                  >
                    Request This Service
                    <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}

      <section className="bg-white py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-700">
                Why TopStudyTutor
              </span>

              <h2 className="mt-6 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                Support That Fits Your Academic Journey
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Every student has different academic requirements.
                Our platform makes it easier to communicate your
                needs, receive a quotation and manage your
                academic support requests.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <Lightbulb className="mt-1 shrink-0 text-blue-600" size={25} />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Clear Academic Guidance
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      Get assistance that addresses your stated
                      academic requirements.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <ClipboardCheck className="mt-1 shrink-0 text-green-600" size={25} />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Organized Order Management
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      Submit requirements and keep track of your
                      requests through your account.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <GraduationCap className="mt-1 shrink-0 text-purple-600" size={25} />
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Multiple Areas of Expertise
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      Find support across a variety of academic
                      disciplines and learning needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-8 sm:p-12">
              <div className="rounded-2xl bg-white p-7 shadow-sm sm:p-9">
                <BookOpen size={42} className="text-blue-600" />

                <h3 className="mt-6 text-2xl font-extrabold text-slate-900">
                  Have an academic requirement?
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
                  Tell us what you need, attach your instructions
                  and receive a quotation based on your order
                  requirements.
                </p>

                <Link
                  href="/submit"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
                >
                  Submit Your Requirements
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
              Simple Process
            </span>

            <h2 className="mt-6 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              How to Get Started
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Getting started with TopStudyTutor is straightforward.
            </p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <span className="text-5xl font-extrabold text-blue-100">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}

      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 py-20 text-white">
        <div className="container mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Get Started?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Submit your academic requirements and take the next
            step toward getting the support you need.
          </p>

          <Link
            href="/submit"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
          >
            Order Now
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
