"use client";

import { CheckCircle2, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Mehta",
    title: "Business Executive",
    quote:
      "The Mercedes E-Class was pristine. The chauffeur was punctual and knew the quickest routes from Kalyan to the airport. True luxury service.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBP4bq_G2_k8w8pis1X5SJ0k1PZ6uqGVXeGxV6ufupnxFFqW48sskNU5tYEEQLKYJj4gIkcBB3u_mY30d3oM8AuF5ODedFDTpH9TKCMtMrY8oNlBb85JPVdU_YbdpTjl5T9EeNvel_o6E9xxuZwEFspNHHXKSyDQw_bwv4y4H5TQqx1ltQhXbeDnftmke9dkVVDUpu5cD7QBoD4DeGJ0Lm_BPwxgEfvz7qRPoCATReKEOJXh3yp9PvvKn2b2nc1Ke5nByj8jmKnxA",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    title: "Event Planner",
    quote:
      "Booking via WhatsApp was seamless. No hidden charges, just pure transparency. GoShah made our wedding entry absolutely spectacular.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDMk2YKamur7UUtg2aM53-JmHoKN7frIA-McItXEzAz71FtL84veFYIYkwDygGflkk8LGkS4b1Yhxv4v1eFI0Qm49oxSGEZ04IlK8CT0U1oMH8_O813jRYDZTp2FohI60Qi3aILBZGK443eQs8VL__iwkUCPbZrDsXQj2O0zHJ-THI6v8mPgXpKyr2dIB4RdoUlqWCMM7Rb4tkdC5qHu_wn9KgajgngGFFZtk8buSt8msspJdD_2bmmS5FxfKyRG_Er4UrFPMRAtQ",
    rating: 5,
  },
  {
    name: "Amit Patel",
    title: "Frequent Traveler",
    quote:
      "I rely on GoShah for all my airport transfers. The cars are always clean, smelling fresh, and the drivers are incredibly professional.",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAX5OFRdDXXz1xGGIDsxcXo-gqhp33NxlmbCbe3h7CAFRLAySCeAfkbcpXgPIw3CZ4k_f5MEyKI8wRChIfCl1GfQ04chQbMkH5g-Z9CsEij88ZXmjmnAUAt2r57z5lkeuw8BVWGAkaxOSY8Z5ez2rDg6hlmd1dNcwvr-EHCaYdXRUHMYrdlyuC-mf-IGGKJ30JZJpaIvtGDpJiodqKOJwVWV5bPtN9X-uyII9tTR5Cqd-Mj0PkaCvtStEgExflfQ_531lujIX3IfA",
    rating: 4.5,
  },
];

export function TestimonialsCarousel() {
  const scrolling = [...testimonials, ...testimonials];

  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 -z-10 origin-bottom-right skew-y-3 bg-primary/5 dark:bg-primary/10" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-block rounded-full border border-accent-gold/20 bg-accent-gold/10 py-1 px-3 text-sm font-semibold uppercase tracking-wider text-accent-gold">
            Trusted by Clients
          </span>
          <h2 className="mb-3 text-3xl font-bold text-primary dark:text-white md:text-4xl">
            Mumbai&apos;s Elite Choice
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-gray-600 dark:text-gray-300 md:text-base">
            See why business leaders and families in Kalyan and Mumbai trust
            GoShah for their premium travel needs.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="marquee-track gap-6">
            {scrolling.map((t, idx) => (
              <article
                key={`${t.name}-${idx}`}
                className={`flex h-full min-w-[260px] max-w-sm flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800 md:min-w-[320px] ${
                  idx % 2 === 0 ? "mt-2" : "-mt-2"
                }`}
              >
                <div className="mb-3 flex items-center gap-1 text-amber-400">
                  {Array.from({ length: Math.floor(t.rating) }).map((_, k) => (
                    <Star key={k} className="h-4 w-4" />
                  ))}
                  {t.rating % 1 !== 0 && <Star className="h-4 w-4 opacity-60" />}
                </div>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  “{t.quote}”
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-primary dark:text-white">
                        {t.name}
                      </div>
                      <div className="text-xs text-gray-500">{t.title}</div>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 rounded border border-emerald-100 bg-emerald-50 px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-300">
            Rated <span className="font-semibold">4.9/5</span> based on{" "}
            <span className="font-semibold">500+</span> rides
          </div>
        </div>
      </div>
    </section>
  );
}


