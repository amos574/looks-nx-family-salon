import { useState } from 'react';
import { Phone, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salon';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[78svh] items-center overflow-hidden bg-[#111827] sm:min-h-[82svh]"
    >
      {!imageError ? (
        <img
          src="/images/inside-B.jpg"
          alt="Looks Nx Family Salon styling floor and interior chairs in Goregaon West, Mumbai"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#1b2e13] to-slate-950"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/75"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#76B82A] pb-2 text-sm font-medium text-white/95 tabular-nums">
            <Star
              className="h-4 w-4 shrink-0 fill-[#76B82A] text-[#76B82A]"
              aria-hidden="true"
            />
            <span>{SALON_INFO.rating}</span>
            <span className="text-white/80">
              ({SALON_INFO.reviewCount} Google Reviews)
            </span>
            <span aria-hidden="true" className="text-white/50">
              •
            </span>
            <span>Est. {SALON_INFO.established}</span>
          </div>

          <h1 className="font-display mt-6 text-balance text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-white">
            {SALON_INFO.name}
          </h1>

          <p className="mt-4 max-w-xl text-balance text-lg font-medium leading-relaxed text-slate-100 sm:text-xl">
            {SALON_INFO.heroSubtitle}
          </p>

          <p className="mt-2 text-sm font-normal text-slate-200/90 sm:text-base">
            {SALON_INFO.hours} · Home Services {SALON_INFO.homeServices}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={SALON_INFO.generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#76B82A] px-6 py-3 text-base font-semibold text-[#111827] transition-colors hover:bg-[#82C435] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Book on WhatsApp</span>
            </a>

            <a
              href={SALON_INFO.phoneHref}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-white/40 bg-black/35 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white tabular-nums"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {SALON_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
