export function TrustIndicators() {
  return (
    <section className="section bg-[#F5F7FA]">
      <div className="page-shell">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* 500+ Happy Customers */}
          <div className="group rounded-2xl bg-white p-6 shadow-sm shadow-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-500">
              <span className="text-2xl">👥</span>
            </div>
            <div className="mb-1 font-heading text-3xl font-bold text-[#0F2847]">
              500+
            </div>
            <div className="mb-1 text-sm font-semibold text-slate-700">
              Happy Customers
            </div>
            <p className="text-sm text-slate-500">
              Real bookings, real reviews, and real journeys across Mumbai and
              Kalyan.
            </p>
          </div>

          {/* 4.9 Rating */}
          <div className="group rounded-2xl bg-white p-6 shadow-sm shadow-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
              <span className="text-2xl">⭐</span>
            </div>
            <div className="mb-1 font-heading text-3xl font-bold text-[#0F2847]">
              4.9
            </div>
            <div className="mb-1 flex items-center gap-1 text-sm font-semibold text-slate-700">
              Customer Satisfaction
            </div>
            <p className="text-sm text-slate-500">
              Consistently rated 4.9/5 based on verified, repeat customers.
            </p>
          </div>

          {/* 24/7 Support */}
          <div className="group rounded-2xl bg-white p-6 shadow-sm shadow-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
              <span className="text-2xl">🎧</span>
            </div>
            <div className="mb-1 text-sm font-semibold text-slate-700">
              24/7 Expert Support
            </div>
            <p className="text-sm text-slate-500">
              Always here when you need us—whether it&apos;s 6 AM airport runs
              or midnight emergencies.
            </p>
          </div>

          {/* Insured Fleet */}
          <div className="group rounded-2xl bg-white p-6 shadow-sm shadow-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
              <span className="text-2xl">🛡️</span>
            </div>
            <div className="mb-1 text-sm font-semibold text-slate-700">
              100% Insured Fleet
            </div>
            <p className="text-sm text-slate-500">
              Comprehensive coverage on every vehicle so every kilometer is
              protected.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}



