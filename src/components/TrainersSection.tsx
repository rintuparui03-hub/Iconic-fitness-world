import { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { TRAINERS } from '../data/gymData';

export function TrainersSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="trainers" className="border-b border-white/10 bg-[#09090B] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#EF233C]">Coaching Roster</p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Meet Your Coaches
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Certified strength, CrossFit, and mobility specialists on the floor from 5 AM until close.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="group flex flex-col border border-white/10 bg-[#121216] transition-colors duration-150 hover:border-[#EF233C]/70"
            >
              {/* 3:4 Photo Block with measured scrim and zero-broken-image fallback */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#18181D]">
                {failedImages[trainer.id] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#18181D] via-[#121216] to-[#26090F] p-6 text-center">
                    <Dumbbell className="h-10 w-10 text-[#EF233C]" />
                    <span className="mt-3 font-display text-2xl font-bold text-white uppercase">
                      {trainer.name}
                    </span>
                  </div>
                ) : (
                  <img
                    src={trainer.image}
                    alt={`${trainer.name} — ${trainer.speciality} coach at Iconic Fitness World`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [trainer.id]: true }))
                    }
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121216] via-[#121216]/60 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white uppercase">
                    {trainer.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#EF233C]">
                    {trainer.speciality}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {trainer.bio}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4 text-xs font-medium text-zinc-300 tabular-nums">
                  <span>{trainer.experience}</span>
                  <span aria-hidden="true" className="mx-1.5 text-zinc-600">·</span>
                  <span className="text-zinc-400">{trainer.certification}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
