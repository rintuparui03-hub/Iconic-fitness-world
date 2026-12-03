import { useState } from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import { TRANSFORMATIONS } from '../data/gymData';

export function TransformationsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="transformations" className="border-b border-white/10 bg-[#09090B] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#EF233C]">Member Proof</p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Real Transformations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Measured changes in body composition, strength numbers, and everyday stamina recorded by our coaching team.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TRANSFORMATIONS.map((story) => (
            <article
              key={story.id}
              className="flex flex-col justify-between border border-white/10 bg-[#121216]"
            >
              <div>
                {story.image && !failedImages[story.id] ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181D]">
                    <img
                      src={story.image}
                      alt={`${story.memberName} training after ${story.timeframe} transformation`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [story.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121216] to-transparent"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col justify-between bg-gradient-to-br from-[#1A1216] via-[#121216] to-[#09090B] p-7 border-b border-white/10">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400 tabular-nums">
                      <span>Member Log</span>
                      <span>{story.timeframe}</span>
                    </div>
                    <div>
                      <p className="font-display text-4xl font-extrabold text-[#EF233C] uppercase tabular-nums">
                        {story.outcomeBadge}
                      </p>
                      <p className="mt-2 text-sm text-zinc-300">
                        {story.program}
                      </p>
                    </div>
                  </div>
                )}

                {/* Before -> After Metric Strip */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-y border-white/10 bg-[#09090B] px-5 py-4">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-500 uppercase">Before</p>
                    <p className="mt-0.5 font-mono text-xs font-medium text-zinc-300 tabular-nums">
                      {story.beforeMetric}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#EF233C]" />
                  <div>
                    <p className="text-[11px] font-medium text-[#EF233C] uppercase">After</p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                      {story.afterMetric}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <Quote className="h-5 w-5 text-[#EF233C]" aria-hidden="true" />
                  <blockquote className="mt-3 text-sm leading-relaxed text-zinc-200">
                    “{story.quote}”
                  </blockquote>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-xs text-zinc-400 tabular-nums">
                <span className="font-semibold text-white">{story.memberName}</span>
                <span>
                  {story.program} <span aria-hidden="true" className="mx-1 text-zinc-600">·</span> {story.timeframe}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
