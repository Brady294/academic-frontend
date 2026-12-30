
import Link from "next/link";
import {
  Briefcase,
  Laptop,
  Cog,
  Scale,
  HeartPulse,
  BookOpen,
  BarChart3,
  Calculator,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const subjects = [
  {
    icon: Briefcase,
    title: "Business",
    description:
      "Academic support across business administration, management and commercial disciplines.",
    areas: [
      "Business Management",
      "Marketing",
      "Finance and Accounting",
      "Human Resource Management",
      "Economics",
      "Entrepreneurship",
    ],
  },
  {
    icon: Laptop,
    title: "Computer Science",
    description:
      "Guidance across computing, information technology and software development subjects.",
    areas: [
      "Programming",
      "Database Management",
      "Artificial Intelligence",
      "Cybersecurity",
      "Web Development",
      "Information Systems",
    ],
  },
  {
    icon: Cog,
    title: "Engineering",
    description:
      "Support with technical concepts, engineering principles and applied problem-solving.",
    areas: [
      "Mechanical Engineering",
      "Civil Engineering",
      "Electrical Engineering",
      "Software Engineering",
      "Engineering Mathematics",
      "Project Design",
    ],
  },
  {
    icon: Scale,
    title: "Law",
    description:
      "Academic guidance in legal research, legal principles and critical case analysis.",
    areas: [
      "Constitutional Law",
      "Contract Law",
      "Criminal Law",
      "Case Briefs",
      "Legal Research",
      "International Law",
    ],
  },
  {
    icon: HeartPulse,
    title: "Nursing & Healthcare",
    description:
      "Academic assistance covering healthcare concepts, nursing practice and public health.",
    areas: [
      "Nursing",
      "Public Health",
      "Healthcare Management",
      "Pharmacology",
      "Health Promotion",
      "Medical Research",
    ],
  },
  {
    icon: BookOpen,
    title: "Humanities",
    description:
      "Support with critical analysis, interpretation, writing and research in humanities.",
    areas: [
      "History",
      "Literature",
      "Philosophy",
      "Sociology",
      "Psychology",
      "Political Science",
    ],
  },
  {
    icon: BarChart3,
    title: "Statistics & Data Analysis",
    description:
      "Guidance in statistical concepts, quantitative methods and data interpretation.",
    areas: [
      "SPSS",
      "R Programming",
      "Microsoft Excel",
      "Regression Analysis",
      "Probability",
      "Research Statistics",
    ],
  },
  {
    icon: Calculator,
    title: "Mathematics",
    description:
      "Academic guidance in mathematical concepts, calculations and problem-solving.",
    areas: [
      "Calculus",
      "Algebra",
      "Differential Equations",
      "Linear Algebra",
      "Probability",
      "Applied Mathematics",
    ],
  },
];

export default function SubjectsPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-900 pb-24 pt-40 text-white sm:pt-44">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-blue-100">
              Academic Disciplines
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Explore the Subjects We Cover
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
              Discover academic support across a wide range of
              disciplines. Find your subject and tell us about
              your learning or research requirements.
            </p>

            <Link
              href="/submit"
              className="mt-10 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Submit Your Requirements
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* Subjects */}

      <section className="py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Browse Our Subject Areas
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Explore the areas covered within each discipline.
              If your subject is not listed, you can still contact
              our team with your requirements.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const Icon = subject.icon;

              return (
                <article
                  key={subject.title}
                  className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl sm:p-8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={30} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {subject.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {subject.description}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <h4 className="mb-4 text-sm font-bold text-slate-900">
                      Areas Covered
                    </h4>

                    <ul className="grid grid-cols-1 gap-3">
                      {subject.areas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2
                            size={16}
                            className="shrink-0 text-green-600"
                          />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/submit"
                    className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-800"
                  >
                    Request Support
                    <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 py-20 text-white">
        <div className="container mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Cannot Find Your Subject?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Send us your academic requirements and our team
            can review the type of support you need.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/submit"
              className="rounded-xl bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Submit Requirements
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
