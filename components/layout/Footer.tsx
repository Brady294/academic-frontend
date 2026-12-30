
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { label: "Essay Writing", href: "/services#essay-writing" },
  { label: "Research Papers", href: "/services#research-papers" },
  { label: "Dissertations", href: "/services#dissertations" },
  { label: "Online Classes", href: "/services#online-classes" },
  { label: "Editing & Proofreading", href: "/services#editing-proofreading" },
  { label: "Academic Tutoring", href: "/services#academic-tutoring" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Cookie Policy", href: "/cookies" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">

          {/* Company */}

          <div className="sm:col-span-2">
            <Link
              href="/"
              className="inline-block text-3xl font-bold text-white transition hover:text-blue-400"
            >
              TopStudyTutor
            </Link>

            <p className="mt-5 max-w-md leading-8 text-slate-400">
              TopStudyTutor provides professional academic writing,
              tutoring, proofreading and research assistance to
              students around the world.
            </p>

            <div className="mt-7 rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="font-semibold text-white">
                Powered by Brady Freelance Service
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Delivering professional academic and freelance
                solutions with integrity and excellence.
              </p>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 transition hover:text-blue-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}

          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Our Services
            </h3>

            <ul className="space-y-4">
              {services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 transition hover:text-blue-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Contact Us
            </h3>

            <div className="space-y-5 text-sm">
              <a
                href="mailto:support@topstudytutor.com"
                className="flex items-start gap-3 text-slate-400 transition hover:text-blue-400"
              >
                <Mail size={18} className="mt-0.5 shrink-0" />
                <span>support@topstudytutor.com</span>
              </a>

              <a
                href="tel:+18638553283"
                className="flex items-start gap-3 text-slate-400 transition hover:text-blue-400"
              >
                <Phone size={18} className="mt-0.5 shrink-0" />
                <span>+1 (863) 855 - 3283</span>
              </a>

              <div className="flex items-start gap-3 text-slate-400">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                <span>Delaware, USA</span>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
            >
              Get in touch
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom */}

        <div className="mt-16 border-t border-slate-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <p className="text-center text-sm text-slate-400">
              © {new Date().getFullYear()} TopStudyTutor.
              All Rights Reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-400 transition hover:text-blue-400"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2 text-sm text-green-400">
              <ShieldCheck size={18} />
              SSL Secured
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
