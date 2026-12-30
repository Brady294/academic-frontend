import Link from "next/link";
import { ArrowLeft, Cookie } from "lucide-react";

export default function CookiesPage() {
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
            <Cookie className="h-7 w-7" />
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Cookie Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            Learn how cookies and similar technologies may be used
            when you visit and interact with the TopStudyTutor website.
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
              This Cookie Policy explains what cookies are, how they
              may be used on the TopStudyTutor website and how you
              can manage them through your browser.
            </p>
            <p className="mt-3">
              This policy should be read together with our{" "}
              <Link
                href="/privacy"
                className="font-semibold text-blue-700 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              2. What Are Cookies?
            </h2>
            <p className="mt-3">
              Cookies are small text files that websites may store
              on your device when you visit them. They can help a
              website remember information about your visit, maintain
              sessions and support website functionality.
            </p>
            <p className="mt-3">
              Similar technologies may also be used to store or
              access information on your device.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              3. Types of Cookies
            </h2>

            <div className="mt-5 space-y-5">
              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">
                  Essential Cookies
                </h3>
                <p className="mt-2">
                  These may support core website functions such as
                  account authentication, session management and
                  security. Disabling them may prevent parts of the
                  website from working correctly.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">
                  Functional Cookies
                </h3>
                <p className="mt-2">
                  These may help remember preferences or settings
                  so that the website can provide a more consistent
                  experience.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">
                  Analytics Cookies
                </h3>
                <p className="mt-2">
                  If analytics services are used, these cookies may
                  help understand how visitors interact with the
                  website and identify areas for improvement.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-slate-900">
                  Third-Party Cookies
                </h3>
                <p className="mt-2">
                  Certain third-party services integrated into the
                  website may use their own cookies or similar
                  technologies according to their respective
                  policies.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              4. Why We May Use Cookies
            </h2>
            <p className="mt-3">
              Cookies and similar technologies may be used to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Maintain secure account sessions.</li>
              <li>Support website navigation and functionality.</li>
              <li>Remember selected website preferences.</li>
              <li>Help identify technical issues.</li>
              <li>Understand website performance and usage where analytics are enabled.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              5. Managing Cookies
            </h2>
            <p className="mt-3">
              Most web browsers allow you to view, block or delete
              cookies through their privacy or security settings.
            </p>
            <p className="mt-3">
              You can usually configure your browser to notify you
              when cookies are being stored or to reject certain
              cookies.
            </p>
            <p className="mt-3">
              Blocking essential cookies may affect account access,
              authentication and other website functions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              6. Cookie Consent
            </h2>
            <p className="mt-3">
              Where applicable law requires consent before optional
              cookies or similar technologies are used, the relevant
              consent process should be provided before those
              technologies are activated.
            </p>
            <p className="mt-3">
              Essential technologies necessary to provide a service
              requested by a user may be treated differently under
              applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              7. Third-Party Services
            </h2>
            <p className="mt-3">
              Hosting providers, authentication services, analytics
              tools and other integrated services may use cookies
              or similar technologies.
            </p>
            <p className="mt-3">
              Their handling of information is governed by their
              own policies. We recommend reviewing those policies
              where relevant.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              8. Changes to This Policy
            </h2>
            <p className="mt-3">
              We may update this Cookie Policy to reflect changes
              in website functionality, technology or applicable
              requirements. The latest version will be published
              on this page with an updated effective date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              9. Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about this Cookie Policy,
              contact:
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
      </article>
    </main>
  );
}