"use client";

import Link from "next/link";
import { useState } from "react";
import { Diamond, Menu, X, MessageCircle } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#fleet", label: "Our Fleet" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About Us" },
];

export function MainNavbar() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/90 shadow-sm backdrop-blur dark:border-gray-800 dark:bg-[#050b16]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="#top"
          className="flex items-center gap-2"
          onClick={close}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-white/10 dark:text-white">
            <Diamond className="h-5 w-5" />
          </div>
          <span className="font-heading text-lg font-semibold tracking-tight text-primary dark:text-white">
            GoShah
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-primary/80 transition-colors hover:text-primary dark:text-slate-200 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <div className="hidden md:inline-flex">
            <ThemeToggle />
          </div>
          <a
            href="https://wa.me/917208340169"
            className="hidden items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:scale-105 hover:bg-whatsapp-dark md:flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Book Now</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-primary shadow-sm dark:border-gray-700 dark:text-slate-100 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden">
          <div className="border-t border-gray-200 bg-white/95 shadow-lg dark:border-gray-700 dark:bg-[#050b16]/95">
            <div className="flex flex-col gap-2 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="rounded-lg px-2 py-2 text-sm font-medium text-primary dark:text-slate-100"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex items-center justify-between gap-3">
                <ThemeToggle />
                <a
                  href="https://wa.me/917208340169"
                  onClick={close}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-whatsapp-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Reserve on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}


