import { ArrowRight } from 'lucide-react';
import { HeroScene3D } from './HeroScene3D';

interface HeroSectionProps {
  onJoinNowClick: () => void;
  onBookTrialClick: () => void;
}

export function HeroSection({ onJoinNowClick, onBookTrialClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/10 bg-[#09090B]"
    >
      {/* 3D Animated Dumbbell & Floating Shapes Background */}
      <HeroScene3D />

      {/* Measured contrast scrim so left-aligned editorial type meets >=4.5:1 contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090B] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-zinc-300">
            Udang, Howrah <span aria-hidden="true" className="mx-2 text-[#EF233C]">·</span> 5:00 AM – 10:00 PM Daily
          </p>

          <h1
            className="mt-4 font-display text-6xl font-extrabold leading-[0.94] tracking-tight text-white uppercase sm:text-7xl lg:text-[5.5rem]"
            style={{ textWrap: 'balance' }}
          >
            Build the <span className="text-[#EF233C]">strongest</span> version of you.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Competition-grade free weights, coached CrossFit and HIIT batches, and results-driven personal training under one roof.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onJoinNowClick}
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#EF233C] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#FF334B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Join Now</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onBookTrialClick}
              className="inline-flex min-h-[48px] items-center justify-center border border-white/25 bg-[#121216]/90 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#EF233C] hover:text-[#EF233C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF233C]"
            >
              Book a Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
