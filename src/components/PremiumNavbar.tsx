"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#fleet", label: "Our Fleet" },
  { href: "#why", label: "Why GoShah" },
  { href: "#guide", label: "Travel Guide" },
  { href: "#contact", label: "Contact" },
];

export function PremiumNavbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 bg-[#071d3a]/95 backdrop-blur transition-shadow ${
        isScrolled ? "shadow-lg shadow-black/40" : "shadow-sm shadow-black/20"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 lg:h-[72px] lg:px-0">
        {/* Logo */}
        <Link
          href="#top"
          className="flex w-[200px] items-center gap-3"
          aria-label="GoShah Premium Car Rentals"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffce3a] text-xl text-[#071d3a] shadow-md">
            <span className="translate-y-px">🚗</span>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-semibold tracking-tight text-white">
              GoShah
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-300">
              Premium Car Rentals
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <div className="flex items-center gap-6 text-[15px] font-medium text-slate-100">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative pb-1 transition-colors hover:text-teal-300"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-center scale-x-0 rounded-full bg-teal-400 transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3 md:gap-4">
          <a
            href="#contact"
            className="hidden h-10 items-center rounded-xl border border-white/20 px-4 text-sm font-semibold text-slate-50 transition hover:bg-white/10 md:inline-flex"
          >
            Login / Sign Up
          </a>
          <a
            href="https://wa.me/917208340169?text=Hi%20GoShah%2C%20I%27d%20like%20to%20book%20a%20car."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-2 rounded-full bg-[#1FBF3F] px-5 text-sm font-semibold text-[#071d3a] shadow-[0_18px_40px_rgba(34,197,94,0.6)] transition hover:bg-emerald-400 md:inline-flex"
          >
            <span className="text-lg">🟢</span>
            <span>Book Now</span>
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-600 text-slate-100 md:hidden"
            onClick={() => setIsMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm md:hidden">
          <div className="animate-slide-down absolute inset-x-0 top-[72px] rounded-b-3xl bg-white shadow-xl">
            <div className="flex flex-col gap-4 px-6 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-slate-800"
                  onClick={() => setIsMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-2 flex flex-col gap-3">
                <a
                  href="#contact"
                  className="flex h-11 items-center justify-center rounded-xl border border-[#0F2847] text-sm font-semibold text-[#0F2847]"
                  onClick={() => setIsMobileOpen(false)}
                >
                  Login / Sign Up
                </a>
                <a
                  href="https://wa.me/917208340169?text=Hi%20GoShah%2C%20I%27d%20like%20to%20book%20a%20car."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1FBF3F] text-sm font-semibold text-white shadow-md shadow-emerald-400/40"
                  onClick={() => setIsMobileOpen(false)}
                >
                  <span className="text-lg">🟢</span>
                  <span>Reserve Your Ride</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}





