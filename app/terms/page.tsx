import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function TermsPage() {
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
            <FileText className="h-7 w-7" />
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Terms and Conditions
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            These terms explain the conditions governing access to and
            use of the TopStudyTutor website and services.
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
              1. Acceptance of Terms
            </h2>
            <p className="mt-3">
              By accessing or using the TopStudyTutor website, creating
              an account or submitting a service request, you agree to
              these Terms and Conditions. If you do not agree, you
              should not use the services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              2. Description of Services
            </h2>
            <p className="mt-3">
              TopStudyTutor provides academic support services across
              different subjects and assignment types. Available
              services may include writing guidance, research support,
              editing, proofreading, tutoring and technical assistance.
            </p>
            <p className="mt-3">
              Services are subject to assessment of the submitted
              requirements, availability and acceptance of the request.
              We do not guarantee that every request can be accepted.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              3. User Accounts
            </h2>
            <p className="mt-3">
              You are responsible for providing accurate account
              information and maintaining the confidentiality of your
              login credentials.
            </p>
            <p className="mt-3">
              You must notify us if you believe your account has been
              accessed without authorisation. You are responsible for
              activity carried out through your account, subject to
              applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              4. Submitting Orders
            </h2>
            <p className="mt-3">
              When submitting an order, you should provide complete
              and accurate instructions, including:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Assignment topic and description.</li>
              <li>Academic level and subject.</li>
              <li>Required format and referencing instructions.</li>
              <li>Supporting materials and relevant attachments.</li>
              <li>Required deadline.</li>
            </ul>
            <p className="mt-3">
              Missing, inaccurate or subsequently changed instructions
              may affect the quotation, scope or delivery schedule.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              5. Quotations and Pricing
            </h2>
            <p className="mt-3">
              The price of a request is determined using factors such
              as academic level, assignment size, subject complexity,
              deadline and specific requirements.
            </p>
            <p className="mt-3">
              A quotation is based on the information supplied. If
              the requirements change materially, the quotation may
              need to be reviewed before additional work proceeds.
            </p>
            <p className="mt-3">
              Technical and programming assignments may require
              additional administrative review before a quotation
              can be confirmed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              6. Payment Terms
            </h2>
            <p className="mt-3">
              The full quoted amount is payable upfront. Orders are
              not approved for work to begin until the administration
              team has verified the payment.
            </p>
            <p className="mt-3">
              After making payment through an available payment
              method, you must submit the payment confirmation
              through the applicable order process.
            </p>
            <p className="mt-3">
              Payment confirmation does not automatically mean that
              payment has been approved. The administration team
              must verify the payment before the order proceeds.
            </p>
            <p className="mt-3">
              Where a payment cannot be verified, the order may
              remain pending until the issue is resolved.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              7. Deadlines and Delivery
            </h2>
            <p className="mt-3">
              Delivery expectations are determined according to the
              accepted requirements and agreed deadline. You are
              responsible for supplying the necessary instructions
              and materials in a timely manner.
            </p>
            <p className="mt-3">
              Changes to requirements, missing information or
              circumstances outside our reasonable control may affect
              delivery schedules. Any material changes should be
              communicated as soon as possible.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              8. Revisions and Complaints
            </h2>
            <p className="mt-3">
              If you believe delivered work does not address the
              original agreed requirements, contact support with
              specific details and relevant supporting information.
            </p>
            <p className="mt-3">
              Revision requests will be assessed against the original
              instructions and the applicable service agreement.
              Requests involving new or substantially changed
              requirements may require a revised quotation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              9. Academic Integrity and Proper Use
            </h2>
            <p className="mt-3">
              Our services are intended to provide legitimate academic
              support, guidance and learning assistance. Users are
              responsible for complying with their institution's
              academic integrity policies and applicable rules.
            </p>
            <p className="mt-3">
              You must not use our services to misrepresent another
              person's work as your own, violate examination rules,
              commit plagiarism or engage in other forms of academic
              misconduct.
            </p>
            <p className="mt-3">
              You remain responsible for reviewing, understanding
              and appropriately using any materials provided.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              10. Prohibited Activities
            </h2>
            <p className="mt-3">
              You must not:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Provide deliberately false account or order information.</li>
              <li>Attempt to access another user's account.</li>
              <li>Interfere with website security or functionality.</li>
              <li>Upload malicious files or harmful content.</li>
              <li>Use the website for unlawful purposes.</li>
              <li>Abuse, threaten or harass support personnel.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              11. Intellectual Property
            </h2>
            <p className="mt-3">
              Website branding, design, text, graphics and other
              original website materials are protected by applicable
              intellectual property laws.
            </p>
            <p className="mt-3">
              You may not reproduce, distribute or commercially exploit
              protected website materials without appropriate
              authorisation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              12. Privacy
            </h2>
            <p className="mt-3">
              Your use of the website is also subject to our{" "}
              <Link
                href="/privacy"
                className="font-semibold text-blue-700 hover:underline"
              >
                Privacy Policy
              </Link>
              , which explains how personal information may be
              collected and handled.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              13. Service Availability
            </h2>
            <p className="mt-3">
              We aim to keep the website available and functional.
              However, uninterrupted access cannot be guaranteed.
              Maintenance, technical problems or circumstances beyond
              our reasonable control may temporarily affect services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              14. Limitation of Liability
            </h2>
            <p className="mt-3">
              To the extent permitted by applicable law, TopStudyTutor
              is not responsible for indirect or consequential losses
              arising from use of the website or services.
            </p>
            <p className="mt-3">
              Nothing in these terms excludes liability that cannot
              legally be excluded or limited under applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              15. Changes to These Terms
            </h2>
            <p className="mt-3">
              We may update these Terms and Conditions when necessary.
              Updated terms will be published on this page with a
              revised effective date. Continued use of the services
              after changes take effect constitutes acceptance where
              permitted by applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              16. Contact Information
            </h2>
            <p className="mt-3">
              For questions about these terms, contact:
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