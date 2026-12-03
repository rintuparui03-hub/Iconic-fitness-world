import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface BmiCalculatorProps {
  onBookWithGoal: (goal: string) => void;
}

export function BmiCalculator({ onBookWithGoal }: BmiCalculatorProps) {
  const [heightCm, setHeightCm] = useState<number>(174);
  const [weightKg, setWeightKg] = useState<number>(74);

  const bmiStats = useMemo(() => {
    const safeHeight = Math.max(100, Math.min(230, heightCm || 170));
    const safeWeight = Math.max(30, Math.min(200, weightKg || 70));
    const meters = safeHeight / 100;
    const bmi = safeWeight / (meters * meters);

    const minHealthy = Math.round(18.5 * meters * meters);
    const maxHealthy = Math.round(24.9 * meters * meters);

    let category = 'Normal Weight';
    let recommendation = 'Weight Training & Athletic Hypertrophy';
    let goalValue = 'Muscle Gain & Strength';

    if (bmi < 18.5) {
      category = 'Underweight';
      recommendation = 'Strength Building & Caloric Surplus Coaching';
      goalValue = 'Muscle Gain & Strength';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      recommendation = 'Cardio & HIIT + Metabolic Resistance';
      goalValue = 'Weight Loss & Fat Burn';
    } else if (bmi >= 30) {
      category = 'Obese';
      recommendation = '1-on-1 Personal Training & Low-Impact Conditioning';
      goalValue = '1-on-1 Personal Training';
    }

    // Clamp pointer marker between 14 and 38 BMI
    const progressPct = Math.max(0, Math.min(100, ((bmi - 14) / (38 - 14)) * 100));

    return {
      bmi: bmi.toFixed(1),
      category,
      minHealthy,
      maxHealthy,
      recommendation,
      goalValue,
      progressPct,
    };
  }, [heightCm, weightKg]);

  return (
    <section id="bmi" className="border-b border-white/10 bg-[#0E0E12] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Inputs */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#121216] p-7 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#EF233C]">Baseline Check</p>
              <h2
                className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                BMI Calculator
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
                Enter your height and weight to compute your live Body Mass Index and see which Iconic Fitness World track matches your starting baseline.
              </p>

              <div className="mt-8 space-y-7">
                {/* Height Control */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="bmi-height-num" className="text-sm font-medium text-zinc-200">
                      Height (cm)
                    </label>
                    <div className="flex items-center gap-2 border border-white/15 bg-[#09090B] px-3 py-1.5">
                      <input
                        id="bmi-height-num"
                        type="number"
                        min={120}
                        max={220}
                        value={heightCm}
                        onChange={(e) => setHeightCm(Number(e.target.value))}
                        className="w-16 bg-transparent text-right font-mono text-base font-bold text-white tabular-nums focus:outline-none"
                      />
                      <span className="font-mono text-xs text-zinc-400">cm</span>
                    </div>
                  </div>
                  <input
                    aria-label="Height slider in centimeters"
                    type="range"
                    min={130}
                    max={215}
                    value={Math.max(130, Math.min(215, heightCm || 170))}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none bg-[#27272A] accent-[#EF233C]"
                  />
                </div>

                {/* Weight Control */}
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="bmi-weight-num" className="text-sm font-medium text-zinc-200">
                      Weight (kg)
                    </label>
                    <div className="flex items-center gap-2 border border-white/15 bg-[#09090B] px-3 py-1.5">
                      <input
                        id="bmi-weight-num"
                        type="number"
                        min={35}
                        max={180}
                        value={weightKg}
                        onChange={(e) => setWeightKg(Number(e.target.value))}
                        className="w-16 bg-transparent text-right font-mono text-base font-bold text-white tabular-nums focus:outline-none"
                      />
                      <span className="font-mono text-xs text-zinc-400">kg</span>
                    </div>
                  </div>
                  <input
                    aria-label="Weight slider in kilograms"
                    type="range"
                    min={40}
                    max={150}
                    value={Math.max(40, Math.min(150, weightKg || 70))}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none bg-[#27272A] accent-[#EF233C]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5 text-xs text-zinc-400">
              Note: BMI is a general screening ratio. Visit our coaches for an in-gym body fat and skeletal muscle scan.
            </div>
          </div>

          {/* Right Live Output */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#121216] p-7 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="text-sm font-medium text-zinc-400">Live BMI Score</span>
                <span className="font-mono text-xs font-semibold text-[#EF233C] uppercase">
                  {bmiStats.category}
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-4">
                <span
                  aria-live="polite"
                  className="font-display text-7xl font-extrabold tracking-tight text-white tabular-nums sm:text-8xl"
                >
                  {bmiStats.bmi}
                </span>
                <span className="text-sm text-zinc-400">kg/m²</span>
              </div>

              {/* Scale Bar */}
              <div className="mt-6">
                <div className="relative h-2.5 w-full bg-[#27272A]">
                  <div className="grid h-full w-full grid-cols-4 gap-0.5">
                    <div className="bg-zinc-600" />
                    <div className="bg-emerald-500/80" />
                    <div className="bg-amber-500/80" />
                    <div className="bg-[#EF233C]" />
                  </div>
                  <div
                    aria-hidden="true"
                    style={{ left: `${bmiStats.progressPct}%` }}
                    className="absolute -top-1.5 h-5 w-1 -translate-x-1/2 bg-white shadow"
                  />
                </div>
                <div className="mt-2 flex justify-between font-mono text-[11px] text-zinc-500 tabular-nums">
                  <span>14</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>38</span>
                </div>
              </div>

              <div className="mt-8 space-y-3 border border-white/10 bg-[#09090B] p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Healthy Target Range</span>
                  <span className="font-mono font-semibold text-white tabular-nums">
                    {bmiStats.minHealthy} – {bmiStats.maxHealthy} kg
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-3 text-sm">
                  <span className="text-zinc-400">Suggested Track</span>
                  <span className="text-right font-semibold text-white">
                    {bmiStats.recommendation}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBookWithGoal(bmiStats.goalValue)}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#EF233C] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF334B] cursor-pointer"
            >
              <span>Start Free Trial With This Goal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
