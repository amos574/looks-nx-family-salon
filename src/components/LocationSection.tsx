import { Clock, Home, MapPin, Navigation, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salon';
import { WhatsAppIcon } from './WhatsAppIcon';

export function LocationSection() {
  return (
    <section
      id="location"
      className="border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Location &amp; Hours
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Visit us opposite Veena Vadini Society on M.G. Road, Motilal Nagar
            No. 2, Goregaon West.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4D7C0F]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    Address
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-[#111827]">
                    {SALON_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4D7C0F]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    Phone &amp; WhatsApp
                  </h3>
                  <a
                    href={SALON_INFO.phoneHref}
                    className="mt-1 inline-block text-base font-semibold text-[#111827] underline decoration-[#76B82A] decoration-2 underline-offset-4 transition-colors hover:text-[#4D7C0F] tabular-nums"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4D7C0F]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    Opening Hours
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#111827] tabular-nums">
                    {SALON_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                <Home
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4D7C0F]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-semibold text-slate-500">
                    Home Services
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#111827]">
                    {SALON_INFO.homeServices}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={SALON_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#111827] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827]"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={SALON_INFO.generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#76B82A] px-5 py-2.5 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#65A30D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          <div className="min-h-[340px] overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:min-h-[400px] lg:col-span-7 lg:min-h-full">
            <iframe
              title="Looks Nx Family Salon location on Google Maps"
              src={SALON_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-[340px] w-full border-0 lg:min-h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
