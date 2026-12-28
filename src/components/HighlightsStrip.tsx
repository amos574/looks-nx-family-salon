import { CalendarCheck, Clock, Home, Users } from 'lucide-react';
import { HIGHLIGHTS } from '../data/salon';

const ICONS = {
  'since-2017': CalendarCheck,
  'family-friendly': Users,
  'home-services': Home,
  'open-daily': Clock,
} as const;

export function HighlightsStrip() {
  return (
    <section
      aria-label="Why choose Looks Nx Family Salon"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
          {HIGHLIGHTS.map((item) => {
            const Icon = ICONS[item.id];
            return (
              <div
                key={item.id}
                className="flex items-start gap-3.5 py-6 sm:px-5 sm:odd:pl-0 sm:even:pr-0 lg:px-6 lg:odd:pl-6 lg:even:pr-6 lg:first:pl-0 lg:last:pr-0"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#4D7C0F]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-base font-semibold leading-snug text-[#111827] tabular-nums">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm leading-snug text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
