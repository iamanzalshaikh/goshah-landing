export function WhyChoose() {
  return (
    <section id="why" className="section bg-white">
      <div className="page-shell">
        <div className="mb-10 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-teal-500">
            Why Choose GoShah
          </p>
          <h2 className="font-heading text-3xl font-bold text-[#0F2847] sm:text-[32px]">
            Experience Premium Travel
            <br className="hidden sm:inline" /> in Mumbai &amp; Kalyan
          </h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            We redefine car rentals with transparency, comfort, and service that
            feels truly premium.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-[#F5F9FF] p-7 shadow-sm shadow-slate-100">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500">
              <span className="text-xl">✅</span>
            </div>
            <h3 className="mb-2 font-heading text-lg font-semibold text-[#0F2847]">
              Meticulously Maintained
            </h3>
            <p className="text-sm leading-relaxed text-slate-500">
              Every vehicle undergoes a rigorous multi‑point inspection and deep
              sanitization before it reaches your driveway.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F5F9FF] p-7 shadow-sm shadow-slate-100">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-500">
              <span className="text-xl">💳</span>
            </div>
            <h3 className="mb-2 font-heading text-lg font-semibold text-[#0F2847]">
              Transparent Pricing
            </h3>
            <p className="text-sm leading-relaxed text-slate-500">
              No hidden charges, no surprises. The price you see is exactly what
              you pay for your journey.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F5F9FF] p-7 shadow-sm shadow-slate-100">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-500">
              <span className="text-xl">🎧</span>
            </div>
            <h3 className="mb-2 font-heading text-lg font-semibold text-[#0F2847]">
              24/7 Premium Support
            </h3>
            <p className="text-sm leading-relaxed text-slate-500">
              Round‑the‑clock roadside assistance anywhere in Mumbai &amp;
              Kalyan. We&apos;re always just a WhatsApp away.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}



