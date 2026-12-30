
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import Logo from "./Logo";

const navigationLinks = [
  { label: "Writing Help", href: "/services" },
  { label: "Subjects", href: "/subjects" },
  { label: "Samples", href: "/samples" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200 bg-white/95 shadow-lg backdrop-blur-xl"
          : "border-transparent bg-white/90 backdrop-blur-md"
      }`}
    >
      <div className="container-page flex h-24 items-center justify-between">

        {/* Logo */}

        <div onClick={closeMobileMenu}>
          <Logo />
        </div>

        {/* Desktop Navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 text-[15px] font-medium lg:flex"
        >
          {navigationLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-slate-700 transition hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="whitespace-nowrap font-semibold text-slate-700 transition hover:text-blue-600"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="btn-secondary whitespace-nowrap px-5 py-2"
          >
            Sign Up
          </Link>

          <Link
            href="/submit"
            className="whitespace-nowrap rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Order Now
          </Link>
        </div>

        {/* Mobile Menu Button */}

        <button
          type="button"
          onClick={() => setMobileOpen((previous) => !previous)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="rounded-xl p-2 text-slate-800 transition hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? (
            <X size={26} />
          ) : (
            <Menu size={26} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white shadow-xl lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="container-page flex flex-col gap-5 py-7"
          >
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="font-medium text-slate-700 transition hover:text-blue-600"
              >
                {item.label}
              </Link>
            ))}

            <div className="my-1 border-t border-slate-200" />

            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="font-semibold text-slate-700 transition hover:text-blue-600"
            >
              Login
            </Link>

            <Link
              href="/register"
              onClick={closeMobileMenu}
              className="btn-secondary justify-center"
            >
              Sign Up
            </Link>

            <Link
              href="/submit"
              onClick={closeMobileMenu}
              className="btn-primary justify-center bg-gradient-to-r from-orange-500 to-orange-600"
            >
              Order Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
