export function PremiumTestimonials() {
  const testimonials = [
    {
      name: "Aditya Sharma",
      title: "Business Traveler · Mumbai",
      quote:
        "The transparency at GoShah is unmatched. The car was spotless and ready on time, and every charge was clearly explained.",
    },
    {
      name: "Priya Deshmukh",
      title: "Weekend Getaway · Kalyan",
      quote:
        "Extremely well‑maintained cars. It felt like driving a brand‑new vehicle. The WhatsApp team was polite and helpful throughout.",
    },
    {
      name: "Rohan Mehta",
      title: "Corporate Commute · Thane",
      quote:
        "Finally a rental service that truly understands ‘premium’. GoShah is now my default choice for client meetings and trips.",
    },
  ];

  return (
    <section className="section bg-white">
      <div className="page-shell">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-teal-500">
              Client Stories
            </p>
            <h2 className="font-heading text-2xl font-bold text-[#0F2847] sm:text-3xl">
              Trusted by Mumbai&apos;s Elite
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              Over 500+ customers rate us 5 stars for transparency, comfort, and
              service.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="flex h-full flex-col rounded-3xl bg-[#F5F7FA] p-6 shadow-sm shadow-slate-100"
            >
              <div className="mb-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F2847]">
                      {t.name}
                    </h3>
                    <p className="text-xs text-slate-500">{t.title}</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-600">
                    Verified
                  </span>
                </div>
                <div className="mt-2 text-sm text-amber-400">
                  {"★★★★★"}
                </div>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-slate-600">
                “{t.quote}”
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}



