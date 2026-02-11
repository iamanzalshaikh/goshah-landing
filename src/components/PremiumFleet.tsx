import Image from "next/image";

export function PremiumFleet() {
  return (
    <section id="fleet" className="section bg-[#F5F7FA]">
      <div className="page-shell">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#0F2847] sm:text-3xl">
              Our Premium Fleet
            </h2>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Select the perfect drive for your journey. Every car is tuned and
              detailed for luxury on Mumbai roads.
            </p>
          </div>
          <a
            href="https://wa.me/917208340169"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm font-semibold text-teal-600 hover:text-teal-700 sm:inline-flex"
          >
            View Full Inventory →
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]">
          {/* Image side */}
          <div className="rounded-3xl bg-[#0F2847] p-4 shadow-xl shadow-slate-300/60">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-900 sm:h-80">
              <Image
                src="https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Maruti Suzuki Baleno in premium studio lighting"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Details side */}
          <div className="rounded-3xl bg-white p-7 shadow-md shadow-slate-200">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700">
                Premium Hatchback
              </span>
              <span className="text-xs font-medium text-slate-400">
                Daily Rate
              </span>
            </div>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-heading text-2xl font-semibold text-[#0F2847] sm:text-[26px]">
                  Maruti Suzuki Baleno
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Automatic • 2023 Model • Smart Hybrid
                </p>
              </div>
              <div className="text-right">
                <div className="font-heading text-2xl font-bold text-[#0F2847]">
                  ₹2,000
                </div>
                <div className="text-xs text-slate-500">per day</div>
              </div>
            </div>

            <div className="mb-5 grid grid-cols-3 gap-3 text-center text-xs text-slate-600">
              <div className="rounded-2xl bg-slate-50 p-3">
                <div className="mb-1 text-base">👥</div>
                <div className="font-semibold text-slate-800">5 Seats</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <div className="mb-1 text-base">⚙️</div>
                <div className="font-semibold text-slate-800">Automatic</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <div className="mb-1 text-base">⛽</div>
                <div className="font-semibold text-slate-800">Petrol</div>
              </div>
            </div>

            <div className="mb-4 grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
              <p>✓ FastTag Enabled</p>
              <p>✓ Smart Hybrid Tech</p>
              <p>✓ Bluetooth Audio</p>
              <p>✓ Comprehensive Insurance</p>
            </div>

            <a
              href="https://wa.me/917208340169?text=I%27d%20like%20to%20reserve%20the%20Maruti%20Baleno."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1FBF3F] text-sm font-semibold text-white shadow-md shadow-emerald-400/40 transition hover:bg-emerald-500"
            >
              <span className="text-lg">🟢</span>
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}



