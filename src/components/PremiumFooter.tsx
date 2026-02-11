export function PremiumFooter() {
  return (
    <footer className="bg-[#0F2847] pt-10 text-slate-200">
      <div className="page-shell grid gap-10 pb-8 md:grid-cols-[minmax(0,1.2fr)_repeat(2,minmax(0,1fr))_minmax(0,1.1fr)]">
        <div>
          <div className="mb-3 font-heading text-lg font-semibold text-white">
            GoShah
          </div>
          <p className="text-sm text-slate-300">
            Redefining premium self‑drive rentals across Mumbai &amp; Kalyan
            with a focus on comfort, transparency, and safety.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              <a href="#fleet" className="hover:text-teal-300">
                Our Fleet
              </a>
            </li>
            <li>
              <a href="#why" className="hover:text-teal-300">
                Why GoShah
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-teal-300">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">
            Service Areas
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>Mumbai &amp; Navi Mumbai</li>
            <li>Kalyan &amp; Dombivli</li>
            <li>Thane District</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-white">
            Contact &amp; Hours
          </h3>
          <p className="text-sm text-slate-300">
            📍 Kalyan &amp; Mumbai, Maharashtra
          </p>
          <p className="mt-1 text-sm text-slate-300">
            📞 +91 7208340169
            <br />
            ✉️ goshahrentalcars@gmail.com
          </p>
          <p className="mt-1 text-sm text-slate-400">Open 24/7</p>
        </div>
      </div>

      <div className="border-t border-slate-700/70">
        <div className="page-shell flex flex-col items-center justify-between gap-3 py-4 text-xs text-slate-400 md:flex-row">
          <p>© {new Date().getFullYear()} GoShah Rental Cars. All rights reserved.</p>
          <p>Designed &amp; Developed by NISARA.AI</p>
        </div>
      </div>
    </footer>
  );
}



