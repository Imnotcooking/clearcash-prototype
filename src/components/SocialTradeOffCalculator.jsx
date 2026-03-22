import React from 'react';
import { Sparkles, ArrowRight, Coffee, CookingPot } from 'lucide-react';

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={[
        'relative inline-flex h-7 w-12 items-center rounded-full transition',
        'ring-1 ring-slate-900/10 shadow-sm',
        checked ? 'bg-emerald-500' : 'bg-slate-200',
      ].join(' ')}
    >
      <span
        className={[
          'inline-block h-6 w-6 transform rounded-full bg-white transition',
          checked ? 'translate-x-6' : 'translate-x-1',
        ].join(' ')}
      />
    </button>
  );
}

export default function SocialTradeOffCalculator() {
  const [swapCoffee, setSwapCoffee] = React.useState(false);
  const [swapMealPrep, setSwapMealPrep] = React.useState(false);

  const saved =
    (swapCoffee ? 3.5 : 0) +
    (swapMealPrep ? 10 : 0);

  return (
    <div className="min-h-full pb-6 w-full bg-gradient-to-b from-indigo-50 via-white to-sky-50">
      <div className="mx-auto w-full max-w-md px-5 pb-24 pt-12">
        <header className="mb-6">
          <p className="text-sm font-semibold tracking-wide text-indigo-700/80">Social Trade-Off Calculator</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            Let’s make tonight easy
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-600">
            No guilt, just options.
          </p>
        </header>

        <section className="rounded-[24px] border border-slate-900/5 bg-white p-5 shadow-[0_18px_60px_-42px_rgba(15,23,42,0.35)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                What’s the plan tonight?
              </p>
              <div className="mt-2 rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-900/5">
                <p className="text-sm font-semibold text-slate-900">Pub with flatmates - £25</p>
              </div>
            </div>
            <div className="shrink-0 rounded-2xl bg-indigo-50 p-3 ring-1 ring-indigo-100">
              <Sparkles className="h-6 w-6 text-indigo-500" />
            </div>
          </div>
        </section>

        <section className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Magic Calculation
            </h2>
            <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100 tabular-nums">
              Saved so far: £{saved.toFixed(2)}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-white/70 bg-white/70 p-6 backdrop-blur-xl shadow-[0_18px_70px_-44px_rgba(79,70,229,0.45)]">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-200/60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-60 w-60 rounded-full bg-sky-200/60 blur-3xl" />

            <p className="text-lg font-semibold tracking-tight text-slate-900">
              You can go guilt-free if you make these two swaps this week:
            </p>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/70 p-4 ring-1 ring-slate-900/5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 ring-1 ring-amber-100">
                    <Coffee className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Make coffee at home tomorrow</p>
                    <p className="text-xs font-semibold text-emerald-700 tabular-nums">Saves £3.50</p>
                  </div>
                </div>
                <Toggle
                  checked={swapCoffee}
                  onChange={setSwapCoffee}
                  label="Toggle swap: make coffee at home tomorrow"
                />
              </div>

              <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/70 p-4 ring-1 ring-slate-900/5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 ring-1 ring-sky-100">
                    <CookingPot className="h-5 w-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Meal prep dinner on Thursday instead of takeaway</p>
                    <p className="text-xs font-semibold text-emerald-700 tabular-nums">Saves £10.00</p>
                  </div>
                </div>
                <Toggle
                  checked={swapMealPrep}
                  onChange={setSwapMealPrep}
                  label="Toggle swap: meal prep dinner on Thursday instead of takeaway"
                />
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-gradient-to-r from-indigo-50 to-sky-50 p-4 ring-1 ring-slate-900/5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-900">Tonight stays fun. The week stays balanced.</p>
                <ArrowRight className="h-5 w-5 text-indigo-500" />
              </div>
              <p className="mt-1 text-xs font-medium text-slate-600">
                You’re choosing swaps, not “restrictions”.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-6">
          <button
            type="button"
            className="w-full rounded-2xl bg-slate-900 px-5 py-4 text-base font-semibold text-white shadow-[0_18px_50px_-28px_rgba(2,6,23,0.65)] transition active:scale-[0.99] hover:bg-slate-900/95"
          >
            Lock it in &amp; Have Fun!
          </button>
          <p className="mt-3 text-center text-xs font-medium text-slate-500">
            You can tweak swaps anytime—this is just your plan.
          </p>
        </div>
      </div>
    </div>
  );
}

