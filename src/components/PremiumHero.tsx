"use client";

import Image from "next/image";

export function PremiumHero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[600px] items-center overflow-hidden bg-[#071d3a] pt-28 text-white sm:min-h-[640px] lg:min-h-[720px]"
    >
      {/* Background gradient & subtle car */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12)_0,_transparent_55%),radial-gradient(circle_at_bottom_right,_rgba(0,212,170,0.18)_0,_transparent_55%)]" />
        <Image
          src="https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Luxury sports car in studio lighting"
          fill
          priority
          className="object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07121f] via-transparent to-[#07121f]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-24 pt-4 lg:px-0">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex animate-fade-in-down items-center gap-2 rounded-full bg-teal-400/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-teal-200">
            <span>Premium Service in Mumbai &amp; Kalyan</span>
          </div>

          <div className="space-y-4">
            <h1 className="animate-slide-up font-heading text-3xl leading-tight tracking-tight text-white sm:text-4xl lg:text-[44px] xl:text-[50px]">
              <span>Experience Luxury at Every Mile</span>
              <br />
              <span className="text-slate-300">
                Premium self‑drive rentals tailored for your journey
              </span>
            </h1>
            <p className="animate-slide-up-delay text-[15px] leading-relaxed text-slate-200/90 sm:text-base lg:max-w-[560px]">
              Transparent pricing, zero hidden charges, and a meticulously
              maintained fleet that defines elegance. Your journey, elevated.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="https://wa.me/917208340169?text=Hi%20GoShah%2C%20I%27d%20like%20to%20reserve%20a%20premium%20car."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1FBF3F] text-[15px] font-semibold text-white shadow-lg shadow-emerald-400/40 transition hover:scale-[1.03] hover:bg-emerald-500 sm:w-[210px]"
            >
              <span className="text-lg">🟢</span>
              <span>Reserve Your Ride</span>
            </a>
            <a
              href="#fleet"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/75 bg-white/5 text-[15px] font-semibold text-white backdrop-blur transition hover:bg-white/15 sm:w-[210px]"
            >
              <span>View Premium Fleet</span>
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* Stats pill card */}
          <div className="mt-8 max-w-3xl rounded-[26px] bg-white p-4 text-slate-900 shadow-[0_24px_80px_rgba(7,18,31,0.65)]">
            <dl className="grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 sm:bg-transparent sm:px-0 sm:py-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-xl text-amber-500">
                  🚗
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Premium Vehicles
                  </dt>
                  <dd className="text-lg font-bold text-[#0F2847]">4+</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 sm:bg-transparent sm:px-0 sm:py-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl text-emerald-500">
                  👥
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Happy Customers
                  </dt>
                  <dd className="text-lg font-bold text-[#0F2847]">500+</dd>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 sm:bg-transparent sm:px-0 sm:py-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-xl text-sky-500">
                  ⭐
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Average Rating
                  </dt>
                  <dd className="text-lg font-bold text-[#0F2847]">4.9/5</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}


