export function PremiumContact() {
  return (
    <section id="contact" className="section bg-white">
      <div className="page-shell">
        <div className="mb-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-[#0F2847] sm:text-3xl">
            Get in Touch
          </h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            We&apos;re here 24/7 to help with bookings, questions, and custom
            travel plans.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-[#F5F7FA] p-6 shadow-sm shadow-slate-100">
            <div className="mb-3 text-2xl">🟢</div>
            <h3 className="mb-1 font-heading text-lg font-semibold text-[#0F2847]">
              WhatsApp Us
            </h3>
            <p className="mb-3 text-sm text-slate-500">
              Instant replies for bookings and quick questions.
            </p>
            <p className="mb-4 text-sm font-semibold text-[#0F2847]">
              +91 7208340169
            </p>
            <a
              href="https://wa.me/917208340169"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[#1FBF3F] px-4 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Chat Now →
            </a>
          </div>

          <div className="rounded-3xl bg-[#F5F7FA] p-6 shadow-sm shadow-slate-100">
            <div className="mb-3 text-2xl">📞</div>
            <h3 className="mb-1 font-heading text-lg font-semibold text-[#0F2847]">
              Call Our Team
            </h3>
            <p className="mb-3 text-sm text-slate-500">
              Speak directly with our travel experts for personalised advice.
            </p>
            <p className="mb-4 text-sm font-semibold text-[#0F2847]">
              +91 7208340169
            </p>
            <a
              href="tel:+917208340169"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 px-4 text-sm font-semibold text-[#0F2847] hover:bg-slate-100"
            >
              Call Now →
            </a>
          </div>

          <div className="rounded-3xl bg-[#F5F7FA] p-6 shadow-sm shadow-slate-100">
            <div className="mb-3 text-2xl">✉️</div>
            <h3 className="mb-1 font-heading text-lg font-semibold text-[#0F2847]">
              Email Support
            </h3>
            <p className="mb-3 text-sm text-slate-500">
              For detailed itineraries, corporate packages, and partnerships.
            </p>
            <p className="mb-4 text-sm font-semibold text-[#0F2847]">
              goshahrentalcars@gmail.com
            </p>
            <a
              href="mailto:goshahrentalcars@gmail.com"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-300 px-4 text-sm font-semibold text-[#0F2847] hover:bg-slate-100"
            >
              Send Email →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}



