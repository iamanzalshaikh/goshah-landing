export function PricingComparison() {
  return (
    <section className="section bg-[#F5F7FA]">
      <div className="page-shell">
        <div className="mb-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-[#0F2847] sm:text-3xl">
            Transparent Pricing, No Hidden Fees
          </h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Choose the plan that fits your journey. Every package comes with
            comprehensive insurance and 24/7 support.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Standard Daily */}
          <div className="flex flex-col rounded-3xl bg-white p-7 shadow-md shadow-slate-200">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-heading text-xl font-semibold text-[#0F2847]">
                  Standard Daily
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Perfect for city drives, airport transfers, and meetings.
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                Flexible
              </span>
            </div>
            <div className="mb-4">
              <div className="font-heading text-2xl font-bold text-[#0F2847]">
                ₹2,000
                <span className="ml-1 text-xs font-normal text-slate-500">
                  / day · Baleno
                </span>
              </div>
              <div className="font-heading text-2xl font-bold text-[#0F2847]">
                ₹2,500
                <span className="ml-1 text-xs font-normal text-slate-500">
                  / day · Ertiga
                </span>
              </div>
            </div>
            <ul className="mb-6 space-y-2 text-sm text-slate-600">
              <li>• Unlimited kilometers</li>
              <li>• Insurance & roadside assistance included</li>
              <li>• Free pick‑up & drop‑off within 15 km</li>
            </ul>
            <button className="mt-auto inline-flex h-11 items-center justify-center rounded-xl bg-[#0F2847] text-sm font-semibold text-white hover:bg-[#081528]">
              Book Daily Ride
            </button>
          </div>

          {/* Weekly Executive */}
          <div className="flex flex-col rounded-3xl bg-[#0F2847] p-7 text-white shadow-lg shadow-slate-300/70">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-heading text-xl font-semibold">
                  Weekly Executive
                </h3>
                <p className="mt-1 text-xs text-slate-200">
                  Ideal for extended stays and frequent business travel.
                </p>
              </div>
              <span className="rounded-full bg-amber-400 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F2847]">
                Best Value
              </span>
            </div>
            <div className="mb-4">
              <div className="font-heading text-2xl font-bold">
                From ₹13,000
                <span className="ml-1 text-xs font-normal text-slate-200">
                  / week
                </span>
              </div>
            </div>
            <ul className="mb-6 space-y-2 text-sm text-slate-100">
              <li>• Special weekly pricing for both Baleno & Ertiga</li>
              <li>• Priority support & flexible extensions</li>
              <li>• Ideal for projects, relocations, or long assignments</li>
            </ul>
            <button className="mt-auto inline-flex h-11 items-center justify-center rounded-xl bg-white text-sm font-semibold text-[#0F2847] hover:bg-slate-100">
              Book Weekly Package
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}



