export function PremiumCTABanner() {
  return (
    <section className="bg-[#0F2847] py-10">
      <div className="page-shell flex flex-col items-center justify-between gap-4 text-center text-white md:flex-row md:text-left">
        <div>
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">
            Ready to Experience <span className="text-[#D4AF37]">Premium</span>?
          </h2>
          <p className="mt-2 text-sm text-slate-200 sm:text-base">
            Skip the paperwork. Book your luxury ride in Mumbai or Kalyan in
            under 2 minutes directly via WhatsApp.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="https://wa.me/917208340169?text=Hi%20GoShah%2C%20I%27m%20ready%20to%20book%20a%20premium%20ride."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1FBF3F] px-6 text-sm font-semibold text-white shadow-md shadow-emerald-400/50 hover:bg-emerald-500"
          >
            <span className="text-lg">🟢</span>
            <span>Book via WhatsApp</span>
          </a>
          <a
            href="#fleet"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/60 px-6 text-sm font-semibold text-white hover:bg-white/10"
          >
            View Our Fleet
          </a>
        </div>
      </div>
    </section>
  );
}



