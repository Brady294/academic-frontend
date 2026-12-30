
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Lightbulb,
  Clock,
  Search,
  FileText,
  PenTool,
} from "lucide-react";

const categories = [
  "All Articles",
  "Study Tips",
  "Academic Writing",
  "Research",
  "Student Success",
  "Time Management",
];

const articles = [
  {
    slug: "how-to-write-a-strong-academic-essay",
    category: "Academic Writing",
    title: "How to Write a Strong Academic Essay",
    excerpt:
      "Learn how to understand essay questions, develop a clear thesis and organize your arguments into a well-structured academic paper.",
    date: "December 2026",
    readTime: "7 min read",
    icon: PenTool,
  },
  {
    slug: "effective-study-habits-for-university-students",
    category: "Study Tips",
    title: "Effective Study Habits for University Students",
    excerpt:
      "Explore practical study techniques that can help you improve concentration, retain information and prepare for assessments.",
    date: "December 2026",
    readTime: "6 min read",
    icon: GraduationCap,
  },
  {
    slug: "how-to-organize-a-research-paper",
    category: "Research",
    title: "How to Organize a Research Paper",
    excerpt:
      "Understand the major sections of a research paper and how to create a logical flow from introduction to conclusion.",
    date: "November 2026",
    readTime: "8 min read",
    icon: Search,
  },
  {
    slug: "managing-academic-deadlines-effectively",
    category: "Time Management",
    title: "Managing Academic Deadlines Effectively",
    excerpt:
      "Use practical planning methods to organize assignments, avoid unnecessary pressure and manage your academic workload.",
    date: "November 2026",
    readTime: "5 min read",
    icon: Clock,
  },
  {
    slug: "understanding-academic-referencing",
    category: "Academic Writing",
    title: "Understanding Academic Referencing",
    excerpt:
      "An introduction to academic citations, reference lists and the importance of acknowledging research sources.",
    date: "October 2026",
    readTime: "6 min read",
    icon: FileText,
  },
  {
    slug: "building-confidence-in-your-studies",
    category: "Student Success",
    title: "Building Confidence in Your Studies",
    excerpt:
      "Discover ways to develop productive learning habits, approach challenging subjects and build confidence in your academic journey.",
    date: "October 2026",
    readTime: "5 min read",
    icon: Lightbulb,
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-900 pb-24 pt-40 text-white sm:pt-44">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-4xl text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-blue-100">
              <BookOpen size={16} />
              TopStudyTutor Blog
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Knowledge, Insights & Academic Resources
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
              Explore practical study advice, academic writing
              guidance, research resources and ideas to support
              your educational journey.
            </p>

          </div>
        </div>
      </section>

      {/* Categories */}

      <section className="border-b border-slate-200 bg-white py-7">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category, index) => (
              <span
                key={category}
                className={`rounded-full px-5 py-2 text-sm font-semibold ${
                  index === 0
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}

      <section className="py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl px-6">

          <div className="mb-10">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
              Featured Resource
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              Featured Article
            </h2>
          </div>

          <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">

            <div className="flex min-h-72 items-center justify-center bg-gradient-to-br from-blue-700 via-indigo-700 to-blue-950 p-10">
              <div className="text-center text-white">
                <GraduationCap
                  size={90}
                  className="mx-auto text-blue-200"
                  strokeWidth={1.3}
                />

                <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-blue-200">
                  Academic Excellence
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <span className="w-fit rounded-full bg-blue-100 px-4 py-2 text-xs font-bold text-blue-700">
                Academic Writing
              </span>

              <h3 className="mt-6 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl">
                How to Write a Strong Academic Essay
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                Learn how to develop a strong thesis, structure
                your arguments, support your ideas with evidence
                and produce a clear academic essay.
              </p>

              <div className="mt-7 flex items-center gap-4 text-sm text-slate-500">
                <span>December 2026</span>
                <span>•</span>
                <span>7 min read</span>
              </div>

              <span className="mt-8 inline-flex items-center gap-2 font-bold text-slate-400">
                Article coming soon
                <ArrowRight size={18} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Articles */}

      <section className="bg-white py-20 sm:py-24">
        <div className="container mx-auto max-w-7xl px-6">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
                Explore Our Resources
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Latest Articles
              </h2>

              <p className="mt-4 max-w-2xl leading-8 text-slate-600">
                Explore helpful information covering academic
                writing, research, studying and student success.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => {
              const Icon = article.icon;

              return (
                <article
                  key={article.slug}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                    <Icon
                      size={65}
                      strokeWidth={1.3}
                      className="text-blue-600"
                    />
                  </div>

                  <div className="p-7">
                    <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                      {article.category}
                    </span>

                    <h3 className="mt-5 text-xl font-bold leading-7 text-slate-900">
                      {article.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {article.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5 text-xs text-slate-500">
                      <span>{article.date}</span>
                      <span>{article.readTime}</span>
                    </div>

                    <div className="mt-5 text-sm font-semibold text-slate-400">
                      Article coming soon
                    </div>
                  </div>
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
            Need Academic Support?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-blue-100">
            Explore our academic services and submit your
            requirements to get started.
          </p>

          <Link
            href="/services"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
          >
            Explore Our Services
            <ArrowRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  );
}
