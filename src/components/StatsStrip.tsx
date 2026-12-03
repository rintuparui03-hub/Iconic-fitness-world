import { STATS } from '../data/gymData';

export function StatsStrip() {
  return (
    <section
      aria-label="Gym Key Metrics"
      className="border-b border-white/10 bg-[#121216]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className={`px-6 py-7 sm:px-8 sm:py-9 ${
              idx % 2 === 1 ? 'border-l border-white/10 sm:border-l-0' : ''
            }`}
          >
            <div className="font-display text-4xl font-extrabold tracking-tight text-white uppercase tabular-nums sm:text-5xl">
              {stat.value.includes('+') ? (
                <>
                  {stat.value.replace('+', '')}
                  <span className="text-[#EF233C]">+</span>
                </>
              ) : (
                stat.value
              )}
            </div>
            <p className="mt-1.5 text-sm font-medium text-zinc-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
