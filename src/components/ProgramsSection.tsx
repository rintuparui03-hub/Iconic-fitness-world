import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Flame, X } from 'lucide-react';
import { PROGRAMS, ProgramItem } from '../data/gymData';

interface ProgramsSectionProps {
  onSelectGoalForTrial: (goal: string) => void;
}

function ProgramGlyph({ id }: { id: string }) {
  switch (id) {
    case 'weight-training':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#EF233C]" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 16h24M8 10v12M24 10v12M5.5 12v8M26.5 12v8" strokeLinecap="square" />
        </svg>
      );
    case 'cardio-hiit':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#EF233C]" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M3 16h5l3.5-8 5 16 4-10 2.5 2H29" strokeLinecap="square" strokeLinejoin="miter" />
        </svg>
      );
    case 'yoga':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#EF233C]" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="16" cy="7" r="2.5" />
          <path d="M16 11v10M9 17l7-3 7 3M10 25l6-4 6 4" strokeLinecap="square" />
        </svg>
      );
    case 'crossfit':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#EF233C]" fill="none" stroke="currentColor" strokeWidth="1.75">
          <polygon points="16,4 28,11 28,21 16,28 4,21 4,11" />
          <path d="M16 10v12M10 16h12" />
        </svg>
      );
    case 'personal-training':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#EF233C]" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="16" cy="16" r="10" />
          <circle cx="16" cy="16" r="4" />
          <path d="M16 3v4M16 25v4M3 16h4M25 16h4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#EF233C]" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M6 20V12M11 24V8M16 21V11M21 25V7M26 19V13" strokeLinecap="square" />
        </svg>
      );
  }
}

export function ProgramsSection({ onSelectGoalForTrial }: ProgramsSectionProps) {
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);

  return (
    <section id="programs" className="border-b border-white/10 bg-[#09090B] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#EF233C]">Training Disciplines</p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Six Programs. Zero Guesswork.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every discipline runs on structured progression, dedicated floor zones, and direct coaching across six daily batches.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col justify-between border border-white/10 bg-[#121216] p-7 transition-colors duration-150 hover:border-[#EF233C]/70"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-zinc-500 tabular-nums">
                    {program.index}
                  </span>
                  <ProgramGlyph id={program.id} />
                </div>

                <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-white uppercase">
                  {program.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {program.shortLine}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="font-mono text-xs text-zinc-400 tabular-nums">
                  {program.duration}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProgram(program)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors duration-150 group-hover:text-[#EF233C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EF233C]"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      {activeProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActiveProgram(null)}
        >
          <div
            className="w-full max-w-xl border border-white/15 bg-[#121216] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="font-mono text-xs font-semibold text-[#EF233C] tabular-nums">
                  Program {activeProgram.index} · {activeProgram.intensity}
                </p>
                <h3
                  id="program-modal-title"
                  className="mt-1 font-display text-4xl font-extrabold text-white uppercase"
                >
                  {activeProgram.name}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close program details"
                onClick={() => setActiveProgram(null)}
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-zinc-300 transition-colors hover:border-[#EF233C] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {activeProgram.description}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border border-white/10 bg-[#09090B] p-4">
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#EF233C] shrink-0" />
                <div>
                  <p className="text-xs text-zinc-400">Session Length</p>
                  <p className="font-mono text-sm font-semibold text-white tabular-nums">
                    {activeProgram.duration}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Flame className="h-4 w-4 text-[#EF233C] shrink-0" />
                <div>
                  <p className="text-xs text-zinc-400">Daily Batches</p>
                  <p className="font-mono text-sm font-semibold text-white tabular-nums">
                    {activeProgram.batchSlots.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              {activeProgram.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 text-[#EF233C] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                className="border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const goal = activeProgram.goalValue;
                  setActiveProgram(null);
                  onSelectGoalForTrial(goal);
                }}
                className="bg-[#EF233C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF334B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Free Trial
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
