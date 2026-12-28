import { useState } from 'react';
import {
  buildServiceWhatsAppUrl,
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
} from '../data/salon';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="services"
      className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            Services &amp; Price Menu
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Transparent starting prices across hair care, skin rituals, nails,
            makeup, and men&apos;s grooming. Final quote depends on hair length
            and service customization.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65A30D] ${
                  isActive
                    ? 'bg-[#111827] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-[#111827]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#76B82A]/70 sm:p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#4D7C0F]">
                  {service.category}
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold leading-snug text-[#111827]">
                  {service.name}
                </h3>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                <p className="text-sm font-semibold text-[#111827] tabular-nums sm:text-base">
                  {service.price}
                </p>
                <a
                  href={buildServiceWhatsAppUrl(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Book ${service.name} on WhatsApp`}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#76B82A] px-4 py-2 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#65A30D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4D7C0F]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>Book</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
