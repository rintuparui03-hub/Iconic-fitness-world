import { useState } from 'react';
import { TIMETABLE } from '../data/gymData';

const FILTERS = ['All', 'Weight Training', 'Cardio & HIIT', 'CrossFit', 'Yoga', 'Zumba'] as const;
type FilterOption = (typeof FILTERS)[number];

const DAYS = [
  { key: 'mon', label: 'Mon' },
  { key: 'tue', label: 'Tue' },
  { key: 'wed', label: 'Wed' },
  { key: 'thu', label: 'Thu' },
  { key: 'fri', label: 'Fri' },
  { key: 'sat', label: 'Sat' },
  { key: 'sun', label: 'Sun' },
] as const;

export function TimetableSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [mobileDay, setMobileDay] = useState<(typeof DAYS)[number]['key']>('mon');

  const isHighlighted = (cellValue: string) => {
    if (activeFilter === 'All') return cellValue !== 'Closed';
    return cellValue === activeFilter;
  };

  return (
    <section id="timetable" className="border-b border-white/10 bg-[#0E0E12] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#EF233C]">Weekly Schedule</p>
            <h2
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              Class Timetable
            </h2>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="group"
            aria-label="Filter timetable by program"
            className="flex flex-wrap items-center gap-1.5 bg-[#09090B] p-1.5 border border-white/10"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#EF233C] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Weekly Grid */}
        <div className="mt-10 hidden overflow-x-auto border border-white/10 bg-[#121216] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10 bg-[#18181D]">
                <th className="px-5 py-4 font-mono text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Batch Timing
                </th>
                {DAYS.map((day) => (
                  <th
                    key={day.key}
                    className="px-4 py-4 font-display text-lg font-bold tracking-wide text-white uppercase"
                  >
                    {day.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {TIMETABLE.map((row) => (
                <tr key={row.time} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-mono text-xs font-semibold text-zinc-200 tabular-nums whitespace-nowrap">
                    {row.time}
                  </td>
                  {DAYS.map((day) => {
                    const value = row[day.key];
                    const matched = isHighlighted(value);
                    const dimmed = activeFilter !== 'All' && !matched;
                    return (
                      <td
                        key={day.key}
                        className={`px-4 py-4 text-sm transition-opacity ${
                          value === 'Closed'
                            ? 'text-zinc-600'
                            : dimmed
                            ? 'text-zinc-600 opacity-35'
                            : activeFilter !== 'All' && matched
                            ? 'font-semibold text-[#EF233C]'
                            : 'font-medium text-zinc-200'
                        }`}
                      >
                        {value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Day-by-Day Selector */}
        <div className="mt-8 md:hidden">
          <div className="grid grid-cols-7 gap-1 border border-white/10 bg-[#09090B] p-1">
            {DAYS.map((day) => (
              <button
                key={day.key}
                type="button"
                onClick={() => setMobileDay(day.key)}
                className={`py-2.5 text-center font-display text-sm font-bold uppercase transition-colors cursor-pointer ${
                  mobileDay === day.key
                    ? 'bg-[#EF233C] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>

          <div className="mt-4 divide-y divide-white/10 border border-white/10 bg-[#121216]">
            {TIMETABLE.map((row) => {
              const value = row[mobileDay];
              const matched = isHighlighted(value);
              const dimmed = activeFilter !== 'All' && !matched;
              return (
                <div
                  key={row.time}
                  className={`flex items-center justify-between px-4 py-4 ${
                    dimmed ? 'opacity-40' : ''
                  }`}
                >
                  <span className="font-mono text-xs font-medium text-zinc-400 tabular-nums">
                    {row.time}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      value === 'Closed'
                        ? 'text-zinc-600'
                        : activeFilter !== 'All' && matched
                        ? 'text-[#EF233C]'
                        : 'text-white'
                    }`}
                  >
                    {value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
