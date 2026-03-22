import React from 'react';
import { CalendarDays, MapPin, Sparkles, Home, Calculator } from 'lucide-react';

const events = [
  {
    id: 'pizza-night',
    title: 'Student Union £2 Pizza Night',
    time: 'Tonight at 7 PM',
    location: 'Student Union Bar',
    pill: 'Food',
    accent: 'from-amber-400 to-orange-500',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    id: 'movie-screening',
    title: 'Campus Society Movie Screening (Free Entry)',
    time: 'Tomorrow at 8 PM',
    location: 'Main Lecture Theatre',
    pill: 'Free',
    accent: 'from-indigo-500 to-sky-500',
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
  },
  {
    id: 'budget-cooking',
    title: 'Peer-led Budget Cooking Masterclass',
    time: 'Thursday at 6 PM',
    location: 'Kitchen Halls',
    pill: 'Skills',
    accent: 'from-emerald-400 to-teal-500',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-700',
  },
];

const navItems = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'calculator', label: 'Social Calculator', Icon: Calculator },
  { id: 'events', label: 'Campus Events', Icon: CalendarDays },
];

export default function CampusSocialFeed() {
  const [rsvps, setRsvps] = React.useState(() => new Set());

  return (
    <div className="min-h-full w-full bg-gradient-to-b from-fuchsia-50 via-white to-sky-50 pb-6">
      <div className="mx-auto w-full max-w-md px-5 pb-8 pt-12">
        <header className="mb-5">
          <p className="text-sm font-semibold tracking-wide text-fuchsia-700/80">Campus Social Feed</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Zero-Guilt Socials
            </h1>
            <div className="rounded-2xl bg-fuchsia-50 p-3 ring-1 ring-fuchsia-100">
              <Sparkles className="h-6 w-6 text-fuchsia-600" />
            </div>
          </div>
          <p className="mt-1 text-sm font-medium text-slate-600">
            Fun plans that won’t stress your budget.
          </p>
        </header>

        <section aria-label="Events feed" className="h-[70dvh] overflow-y-auto pr-1">
          <div className="space-y-4">
            {events.map((e) => {
              const isRsvped = rsvps.has(e.id);
              return (
                <article
                  key={e.id}
                  className="relative overflow-hidden rounded-[28px] border border-white/70 bg-white/70 p-5 shadow-[0_18px_70px_-44px_rgba(2,6,23,0.35)] backdrop-blur-xl"
                >
                  <div className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${e.accent} opacity-25 blur-3xl`} />
                  <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl" />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={[
                            'mt-0.5 flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ring-slate-900/5 shadow-sm',
                            e.iconBg,
                          ].join(' ')}
                        >
                          <CalendarDays className={['h-5 w-5', e.iconColor].join(' ')} />
                        </div>
                        <div>
                          <h2 className="text-base font-semibold leading-snug text-slate-900">
                            {e.title}
                          </h2>
                          <div className="mt-2 flex flex-col gap-1 text-sm font-medium text-slate-600">
                            <div className="flex items-center gap-2">
                              <CalendarDays className="h-4 w-4 text-slate-400" />
                              <span className="tabular-nums">{e.time}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-slate-400" />
                              <span>{e.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setRsvps((prev) => {
                              const next = new Set(prev);
                              if (next.has(e.id)) next.delete(e.id);
                              else next.add(e.id);
                              return next;
                            });
                          }}
                          className={[
                            'rounded-full px-3.5 py-2 text-xs font-semibold ring-1 transition active:scale-[0.99]',
                            isRsvped
                              ? 'bg-emerald-500 text-white ring-emerald-500/20 shadow-sm'
                              : 'bg-white text-slate-700 ring-slate-900/10 hover:bg-slate-50',
                          ].join(' ')}
                        >
                          {isRsvped ? 'RSVP’d' : 'RSVP'}
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <span className="rounded-full bg-slate-900/5 px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-900/5">
                        {e.pill}
                      </span>
                      <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700 ring-1 ring-sky-100">
                        Low-stress
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

