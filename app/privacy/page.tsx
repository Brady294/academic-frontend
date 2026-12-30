import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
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
            <ShieldCheck className="h-7 w-7" />
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            This policy explains how TopStudyTutor handles personal
            information when you use our website and services.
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
              TopStudyTutor respects your privacy and aims to handle
              personal information responsibly. This Privacy Policy
              describes the information that may be collected when you
              visit our website, create an account, submit an order or
              contact our support team.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              2. Information We Collect
            </h2>
            <p className="mt-3">
              Depending on how you use our services, we may collect:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                Account information, including your name, email address
                and contact details.
              </li>
              <li>
                Assignment information, including subject, academic
                level, instructions, files and deadlines.
              </li>
              <li>
                Order information, including quotations, order status
                and communication relating to your requests.
              </li>
              <li>
                Payment confirmation information needed to review and
                verify payments.
              </li>
              <li>
                Technical information such as browser details, device
                information and website usage data where collected.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              3. How We Use Information
            </h2>
            <p className="mt-3">
              Information may be used to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Create and manage user accounts.</li>
              <li>Process and manage submitted orders.</li>
              <li>Review assignment requirements and prepare quotations.</li>
              <li>Verify payment confirmations.</li>
              <li>Communicate about orders and support requests.</li>
              <li>Maintain website security and prevent misuse.</li>
              <li>Improve the operation of our services.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              4. Information Sharing
            </h2>
            <p className="mt-3">
              We do not intend to sell personal information. Information
              may be shared with authorised personnel and service
              providers where necessary to operate the website, process
              requests, maintain security or meet applicable legal
              obligations.
            </p>
            <p className="mt-3">
              We aim to limit access to personal information to people
              and services that need it for legitimate operational
              purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              5. Data Security
            </h2>
            <p className="mt-3">
              We use reasonable technical and organisational measures
              intended to protect information against unauthorised
              access, loss, alteration or disclosure. However, no
              internet transmission or electronic storage system can
              be guaranteed to be completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              6. Data Retention
            </h2>
            <p className="mt-3">
              Information may be retained for as long as reasonably
              necessary to provide services, maintain account and order
              records, resolve disputes, protect the website or meet
              applicable legal requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              7. Cookies and Similar Technologies
            </h2>
            <p className="mt-3">
              Our website may use cookies or similar technologies to
              support essential website functions, maintain sessions,
              improve performance and understand website usage.
            </p>
            <p className="mt-3">
              You can manage cookies through your browser settings.
              Disabling certain cookies may affect website functionality.
            </p>
            <p className="mt-3">
              For more information, see our{" "}
              <Link
                href="/cookies"
                className="font-semibold text-blue-700 hover:underline"
              >
                Cookie Policy
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              8. Your Privacy Choices
            </h2>
            <p className="mt-3">
              You may contact us to ask about personal information
              associated with your account or to request a correction
              where information is inaccurate. Requests will be reviewed
              subject to applicable legal and operational requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              9. Third-Party Services
            </h2>
            <p className="mt-3">
              Our website may rely on third-party services for hosting,
              communications, authentication, payment processing or
              other technical functions. Those providers may process
              information under their own privacy policies and terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              10. Children's Privacy
            </h2>
            <p className="mt-3">
              Our services are not intentionally designed to collect
              personal information from children in violation of
              applicable law. If you believe a child has provided
              personal information improperly, contact us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              11. Changes to This Policy
            </h2>
            <p className="mt-3">
              We may update this Privacy Policy when our services,
              practices or legal obligations change. The updated
              version will be published on this page with a revised
              effective date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">
              12. Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about this Privacy Policy or how
              your information is handled, contact us:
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