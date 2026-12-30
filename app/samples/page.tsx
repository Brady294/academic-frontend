import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Lightbulb,
  Search,
  BarChart3,
} from "lucide-react";

const samples = [
  {
    category: "Essay Writing",
    level: "Undergraduate",
    title: "The Impact of Digital Technology on Modern Education",
    description:
      "An illustrative essay structure showing how to introduce a topic, develop arguments and support conclusions with research.",
    icon: BookOpen,
    sections: [
      "Introduction and background",
      "Benefits of digital learning",
      "Challenges and limitations",
      "Discussion and conclusion",
    ],
  },
  {
    category: "Research Papers",
    level: "Undergraduate",
    title: "Employee Motivation and Organisational Performance",
    description:
      "An example research structure covering a research problem, objectives, literature review and methodology.",
    icon: Search,
    sections: [
      "Research background",
      "Problem statement and objectives",
      "Literature review",
      "Research methodology",
    ],
  },
  {
    category: "Dissertations",
    level: "Postgraduate",
    title: "The Role of Strategic Leadership in Business Growth",
    description:
      "An illustrative dissertation outline demonstrating how a larger academic research project can be organised.",
    icon: GraduationCap,
    sections: [
      "Chapter One: Introduction",
      "Chapter Two: Literature Review",
      "Chapter Three: Methodology",
      "Chapters Four and Five: Findings and Conclusions",
    ],
  },
  {
    category: "Statistics",
    level: "Undergraduate",
    title: "Interpreting Data in Quantitative Research",
    description:
      "A sample analytical structure showing how quantitative results can be presented and discussed.",
    icon: BarChart3,
    sections: [
      "Research questions and variables",
      "Data preparation",
      "Statistical analysis",
      "Interpretation of results",
    ],
  },
  {
    category: "Case Studies",
    level: "Undergraduate",
    title: "Strategic Decision-Making in Business",
    description:
      "An illustrative case study structure for examining a business challenge and evaluating possible solutions.",
    icon: FileText,
    sections: [
      "Case background",
      "Identification of the problem",
      "Analysis of possible solutions",
      "Recommendations",
    ],
  },
  {
    category: "Academic Reports",
    level: "Undergraduate",
    title: "Project Planning and Risk Management",
    description:
      "An example report structure covering project objectives, planning considerations and risk evaluation.",
    icon: Lightbulb,
    sections: [
      "Executive summary",
      "Project objectives and scope",
      "Risk identification and assessment",
      "Recommendations and conclusion",
    ],
  },
];

export default function SamplesPage() {
  return (
    <main className="min-h-screen bg-white pb-20 pt-32">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-6 py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <BookOpen className="h-4 w-4" />
            Academic Examples
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Academic Samples and Research Structures
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Explore illustrative academic structures across different
            assignment types. Use these examples to understand how
            academic work can be organised and presented.
          </p>

          <Link
            href="/submit"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Submit Your Requirements
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-6 py-16">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-blue-700">
            Sample Categories
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Explore Different Academic Formats
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Each example below is an illustrative outline, not a
            completed client assignment or a substitute for your
            institution's academic requirements.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {samples.map((sample) => {
            const Icon = sample.icon;

            return (
              <article
                key={sample.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {sample.level}
                  </span>
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-wider text-blue-700">
                  {sample.category}
                </p>

                <h3 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                  {sample.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {sample.description}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Illustrative structure
                  </h4>

                  <ol className="mt-4 space-y-3">
                    {sample.sections.map((section, index) => (
                      <li
                        key={section}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                          {index + 1}
                        </span>

                        {section}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-auto pt-7">
                  <Link
                    href="/submit"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900"
                  >
                    Request Academic Support
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 px-8 py-12 text-center sm:px-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Have a Specific Assignment in Mind?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Submit your instructions, academic level and deadline.
            Your requirements will be used to determine the appropriate
            service and quotation.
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
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}