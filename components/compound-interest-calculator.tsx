"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRightIcon,
  InformationCircleIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

type Preset = { label: string; amount: number; rate: number; years: number };

const presets: Preset[] = [
  { label: "Starter", amount: 5000, rate: 7, years: 10 },
  { label: "Steady growth", amount: 10000, rate: 8, years: 20 },
  { label: "Long-term", amount: 15000, rate: 9, years: 30 },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function calculateValue(
  principal: number,
  rate: number,
  years: number,
  monthly: number,
) {
  const monthlyRate = rate / 100 / 12;
  const periods = years * 12;
  return (
    principal * Math.pow(1 + monthlyRate, periods) +
    monthly * ((Math.pow(1 + monthlyRate, periods) - 1) / monthlyRate)
  );
}

export function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(10000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(20);

  const projection = useMemo(() => {
    return Array.from({ length: years + 1 }, (_, year) => ({
      year,
      value: calculateValue(principal, rate, year, monthly),
      contributions: principal + monthly * 12 * year,
    }));
  }, [principal, monthly, rate, years]);

  const finalProjection = projection[projection.length - 1]!;
  const finalValue = finalProjection.value;
  const contributions = finalProjection.contributions;
  const interest = finalValue - contributions;
  const maxValue = Math.max(finalValue, 1);
  const chartPoints = projection
    .map(
      ({ year, value }) =>
        `${(year / years) * 100},${100 - (value / maxValue) * 86 - 7}`,
    )
    .join(" ");

  function applyPreset(preset: Preset) {
    setPrincipal(preset.amount);
    setRate(preset.rate);
    setYears(preset.years);
  }

  return (
    <main className="min-h-screen bg-[#f6f8f5] text-[#17352a]">
      <header className="border-b border-[#dce7df] bg-[#f6f8f5]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#1d644b] text-lg font-semibold text-white">
              +
            </span>
            <span className="text-lg font-semibold tracking-tight">
              nest egg
            </span>
          </div>
          <button className="rounded-full border border-[#cadacf] px-4 py-2 text-sm font-medium text-[#416052] transition hover:bg-white">
            How it works
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 pb-16 pt-12 lg:px-8 lg:pt-16">
        <section className="mb-12 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#2d8965]">
            Your future, visualized
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#17352a] sm:text-6xl">
            Make your money
            <br />
            <span className="text-[#2d8965]">work overtime.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#60756a]">
            See how small, consistent choices can grow into something meaningful
            over time.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <section className="rounded-3xl border border-[#dce7df] bg-white p-6 shadow-[0_14px_50px_rgba(35,74,52,0.06)] sm:p-8">
            <div className="mb-8 flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">Set your plan</h2>
                <p className="mt-1 text-sm text-[#718278]">
                  Adjust the sliders to explore.
                </p>
              </div>
              <div className="rounded-full bg-[#eaf5ee] px-3 py-1 text-xs font-semibold text-[#2d8965]">
                USD
              </div>
            </div>
            <div className="mb-7 flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => applyPreset(preset)}
                  className="rounded-full border border-[#dce7df] px-3 py-1.5 text-xs font-medium text-[#557064] transition hover:border-[#7bb696] hover:bg-[#f3faf5]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-7">
              <SliderField
                label="Starting amount"
                value={principal}
                min={0}
                max={50000}
                step={500}
                display={money.format(principal)}
                onChange={setPrincipal}
              />
              <SliderField
                label="Monthly contribution"
                value={monthly}
                min={0}
                max={3000}
                step={50}
                display={money.format(monthly)}
                onChange={setMonthly}
              />
              <SliderField
                label="Expected annual return"
                value={rate}
                min={1}
                max={15}
                step={0.5}
                display={`${rate.toFixed(1)}%`}
                onChange={setRate}
              />
              <SliderField
                label="Time horizon"
                value={years}
                min={1}
                max={40}
                step={1}
                display={`${years} years`}
                onChange={setYears}
              />
            </div>
            <div className="mt-8 flex gap-3 rounded-2xl bg-[#f3f8f4] p-4 text-sm leading-6 text-[#5c7467]">
              <InformationCircleIcon className="mt-0.5 size-5 shrink-0 text-[#2d8965]" />
              <p>
                Based on monthly compounding and contributions made at the end
                of each month.
              </p>
            </div>
          </section>

          <section className="overflow-hidden rounded-3xl bg-[#17352a] text-white shadow-[0_14px_50px_rgba(35,74,52,0.14)]">
            <div className="p-6 pb-0 sm:p-8 sm:pb-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#a9c8b6]">
                    Estimated future value
                  </p>
                  <p className="mt-2 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                    {money.format(finalValue)}
                  </p>
                </div>
                <div className="flex size-11 items-center justify-center rounded-2xl bg-[#2d8965]">
                  <ArrowUpRightIcon className="size-6" />
                </div>
              </div>
              <p className="mt-3 text-sm text-[#a9c8b6]">
                In {years} years, your money could grow by{" "}
                <span className="font-semibold text-[#d6f1df]">
                  {money.format(interest)}
                </span>{" "}
                in interest.
              </p>
            </div>
            <div className="relative mt-8 h-72 px-4 sm:px-8">
              <div className="absolute inset-x-8 top-0 flex justify-between text-[11px] text-[#789889]">
                <span>{money.format(maxValue)}</span>
                <span>{money.format(maxValue * 0.5)}</span>
                <span>$0</span>
              </div>
              <div className="absolute inset-x-8 bottom-10 top-7 flex flex-col justify-between opacity-20">
                <span className="border-t border-dashed border-white" />
                <span className="border-t border-dashed border-white" />
                <span className="border-t border-dashed border-white" />
                <span className="border-t border-dashed border-white" />
              </div>
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-x-8 bottom-10 top-7 h-auto w-[calc(100%-4rem)] overflow-visible"
              >
                <polyline
                  points={chartPoints}
                  fill="none"
                  stroke="#80d5a3"
                  strokeWidth="1.7"
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polygon
                  points={`0,100 ${chartPoints} 100,100`}
                  fill="url(#area)"
                  opacity=".38"
                />
                <defs>
                  <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                    <stop stopColor="#54b97f" />
                    <stop offset="1" stopColor="#54b97f" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-x-8 bottom-3 flex justify-between text-[11px] text-[#789889]">
                <span>Now</span>
                <span>{Math.round(years / 2)} yrs</span>
                <span>{years} yrs</span>
              </div>
            </div>
            <div className="grid grid-cols-2 border-t border-white/10 bg-white/[0.04] px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs text-[#9fbaaa]">Your contributions</p>
                <p className="mt-1 text-lg font-semibold">
                  {money.format(contributions)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9fbaaa]">Growth from interest</p>
                <p className="mt-1 text-lg font-semibold text-[#80d5a3]">
                  +{money.format(interest)}
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-[#75867c]">
          <PlusIcon className="size-4 text-[#2d8965]" /> Compound interest
          rewards consistency.
        </div>
      </div>
    </main>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-3">
      <span className="flex items-center justify-between text-sm font-medium text-[#426052]">
        <span>{label}</span>
        <span className="rounded-lg bg-[#f3f8f4] px-2.5 py-1 font-semibold text-[#17352a]">
          {display}
        </span>
      </span>
      <input
        aria-label={label}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-1.5 w-full cursor-pointer accent-[#2d8965]"
      />
    </label>
  );
}
