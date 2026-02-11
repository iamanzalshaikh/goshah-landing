export function HowItWorks() {
  const steps = [
    {
      title: "Search & Browse",
      desc: "Explore our curated fleet of premium cars tailored for Mumbai and Kalyan roads.",
    },
    {
      title: "Choose Your Car",
      desc: "Pick the vehicle that fits your style. What you see is exactly what you get.",
    },
    {
      title: "WhatsApp Confirm",
      desc: "Send your documents on WhatsApp. Instant approval with zero hidden charges.",
    },
    {
      title: "Pick Up & Drive",
      desc: "Collect your keys from our Kalyan hub or enjoy doorstep delivery.",
    },
  ];

  return (
    <section className="section bg-white">
      <div className="page-shell grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
        <div className="rounded-3xl bg-[#0F2847] p-5 shadow-xl shadow-slate-300/60">
          <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-900 sm:h-80">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08)_0,_transparent_60%)]" />
            <div className="absolute bottom-6 left-6 right-6 space-y-2 text-slate-100">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-200">
                Seamless Experience
              </p>
              <h3 className="font-heading text-2xl font-semibold">
                Rent in 4 Simple Steps
              </h3>
              <p className="text-sm text-slate-200/90">
                We&apos;ve removed the paperwork headache. From browsing to
                driving, experience the fastest rental process in Mumbai &
                Kalyan.
              </p>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-teal-500">
            Seamless Experience
          </p>
          <h2 className="mb-4 font-heading text-2xl font-bold text-[#0F2847] sm:text-3xl">
            Rent in 4 Simple Steps
          </h2>
          <p className="mb-6 text-sm text-slate-500 sm:text-base">
            From first message to keys‑in‑hand in minutes. No long forms, no
            queues, just effortless booking.
          </p>

          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl bg-slate-50 p-4"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-xs font-semibold text-white">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0F2847]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}



