import React from 'react';
import { Home, Calculator, CalendarDays, Flame, Coffee, ShoppingBag } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'calculator', label: 'Social Calculator', Icon: Calculator },
  { id: 'events', label: 'Campus Events', Icon: CalendarDays },
];

export default function ClearCashHome() {

  return (
    <div className="min-h-full w-full bg-gradient-to-b from-sky-50 via-white to-emerald-50 pb-6">
      <div className="mx-auto w-full max-w-md px-5 pb-28 pt-14">
        <header className="mb-6">
          <p className="text-sm font-semibold tracking-wide text-sky-700/80">ClearCash</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            Happy Tuesday, Maya <span aria-hidden="true">👋</span>
          </h1>
        </header>

        <section
          aria-label="Daily splurge"
          className="relative overflow-hidden rounded-[28px] border border-white/70 bg-white/70 p-6 shadow-[0_16px_50px_-28px_rgba(2,132,199,0.55)] backdrop-blur-xl"
        >
          <div className="pointer-events-none absolute -right-14 -top-16 h-48 w-48 rounded-full bg-sky-200/55 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-emerald-200/55 blur-3xl" />

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Your Guilt-Free Daily Splurge
          </p>

          <div className="mt-4 flex items-end gap-2">
            <div className="text-6xl font-bold tracking-tight text-slate-900 tabular-nums">
              £18.50
            </div>
          </div>

          <p className="mt-3 text-sm font-medium text-slate-600">
            Your rent and bills are already covered.
          </p>

          <div className="mt-6 rounded-2xl bg-gradient-to-r from-sky-50 to-emerald-50 p-4 ring-1 ring-slate-900/5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 flex items-center justify-center">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">You’re on track</p>
                <p className="text-xs font-medium text-slate-500">
                  Spend it, enjoy it, move on.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* --- START OF NEW ADDITIONS --- */}

        {/* Streak Widget */}
        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white/60 p-4 ring-1 ring-slate-900/5 backdrop-blur-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
            <Flame className="h-5 w-5 fill-current" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">3-day guilt-free streak! 🔥</p>
            <p className="text-xs font-medium text-slate-500">You're making great choices.</p>
          </div>
        </div>

        {/* Today's Moves */}
        <div className="mt-6">
          <h2 className="mb-3 text-sm font-semibold text-slate-500">Today's Moves</h2>
          <div className="flex flex-col gap-3">

            {/* Transaction 1 */}
            <div className="flex items-center justify-between rounded-2xl bg-white/60 p-4 ring-1 ring-slate-900/5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                  <Coffee className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Campus Cafe</p>
                  <p className="text-xs text-slate-500">10:30 AM</p>
                </div>
              </div>
              <p className="text-sm font-bold text-slate-900">-£3.20</p>
            </div>

            {/* Transaction 2 */}
            <div className="flex items-center justify-between rounded-2xl bg-white/60 p-4 ring-1 ring-slate-900/5 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Tesco Meal Deal</p>
                  <p className="text-xs text-slate-500">1:15 PM</p>
                </div>
              </div>
              <p className="text-sm font-bold text-slate-900">-£3.40</p>
            </div>

          </div>
        </div>

        {/* --- END OF NEW ADDITIONS --- */}
      </div>
    </div>
  );
}

