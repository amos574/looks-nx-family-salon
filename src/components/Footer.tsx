import { SALON_INFO } from '../data/salon';

export function Footer() {
  return (
    <footer className="bg-[#111827] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <a
              href="#top"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              {SALON_INFO.name}
            </a>
            <p className="mt-2 text-sm text-[#A3E635]">
              {SALON_INFO.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {SALON_INFO.address}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Quick Links</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="#services"
                  className="transition-colors hover:text-[#A3E635]"
                >
                  Services &amp; Pricing
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="transition-colors hover:text-[#A3E635]"
                >
                  Shop Gallery
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="transition-colors hover:text-[#A3E635]"
                >
                  Location &amp; Hours
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={SALON_INFO.phoneHref}
                  className="transition-colors hover:text-[#A3E635] tabular-nums"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#A3E635]"
                >
                  Book on WhatsApp
                </a>
              </li>
              <li className="text-slate-400 tabular-nums">
                {SALON_INFO.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-sm text-slate-400">
          <p>© 2026 Looks Nx Family Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
