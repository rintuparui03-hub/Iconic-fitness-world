import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { TRIAL_GOALS, TRIAL_TIMES } from '../data/gymData';

interface FreeTrialFormProps {
  preselectedGoal?: string;
}

export function FreeTrialForm({ preselectedGoal }: FreeTrialFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(TRIAL_GOALS[0]);
  const [preferredTime, setPreferredTime] = useState(TRIAL_TIMES[0]);
  const [error, setError] = useState('');
  const [bookingRef, setBookingRef] = useState<{
    code: string;
    name: string;
    goal: string;
    time: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedGoal && TRIAL_GOALS.includes(preselectedGoal)) {
      setGoal(preselectedGoal);
    }
  }, [preselectedGoal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');
    const code = `IFW-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef({
      code,
      name: name.trim(),
      goal,
      time: preferredTime,
    });
    setName('');
    setPhone('');
  };

  return (
    <section id="free-trial" className="border-b border-white/10 bg-[#09090B] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#EF233C]">7-Day Floor Experience</p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Book a Free Trial Session
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Test our racks, meet the coaches, and join any live morning or evening batch before committing to a membership.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm text-zinc-300">
              <div className="flex items-baseline justify-between">
                <span className="text-zinc-400">Session Pass</span>
                <span className="font-mono font-semibold text-white">Complimentary 1-Day Pass</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-zinc-400">Includes</span>
                <span className="font-medium text-white">Floor Tour · InBody Scan · 1 Live Batch</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-zinc-400">Requirements</span>
                <span className="font-medium text-white">Clean Indoor Training Shoes</span>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-[#121216] p-7 sm:p-10 lg:col-span-7">
            {bookingRef ? (
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-7 w-7 text-[#EF233C] shrink-0" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#EF233C] tabular-nums">
                      Pass Code · {bookingRef.code}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-extrabold text-white uppercase">
                      Trial Pass Reserved for {bookingRef.name}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-300">
                      Show this pass code at the Udang, Howrah reception desk 15 minutes before your selected batch.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 border border-white/10 bg-[#09090B] p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-zinc-500">Training Goal</p>
                    <p className="mt-1 text-sm font-semibold text-white">{bookingRef.goal}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500">Preferred Batch</p>
                    <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                      {bookingRef.time}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setBookingRef(null)}
                  className="border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#EF233C] hover:text-[#EF233C] cursor-pointer"
                >
                  Book Another Pass
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="trial-name" className="block text-sm font-medium text-zinc-200">
                      Full Name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      required
                      className="mt-2 w-full border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#EF233C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="trial-phone" className="block text-sm font-medium text-zinc-200">
                      Phone Number
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      required
                      className="mt-2 w-full border border-white/15 bg-[#09090B] px-4 py-3 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-[#EF233C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="trial-goal" className="block text-sm font-medium text-zinc-200">
                      Primary Goal
                    </label>
                    <select
                      id="trial-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="mt-2 w-full border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white focus:border-[#EF233C] focus:outline-none"
                    >
                      {TRIAL_GOALS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="trial-time" className="block text-sm font-medium text-zinc-200">
                      Preferred Time
                    </label>
                    <select
                      id="trial-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="mt-2 w-full border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-white focus:border-[#EF233C] focus:outline-none"
                    >
                      {TRIAL_TIMES.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#EF233C]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#EF233C] px-7 py-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#FF334B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Confirm Free Trial Pass
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
