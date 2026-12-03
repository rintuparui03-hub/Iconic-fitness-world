export function Footer() {
  return (
    <footer className="bg-[#09090B] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-2xl font-extrabold tracking-wide text-white uppercase"
          >
            Iconic Fitness <span className="text-[#EF233C]">World</span>
          </a>
          <p className="mt-1 text-xs text-zinc-500">
            Bagnan Amta Road, Udang, Howrah · Open 5 AM – 10 PM
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap gap-6 text-sm text-zinc-400">
          <a href="#programs" className="hover:text-white transition-colors">
            Programs
          </a>
          <a href="#plans" className="hover:text-white transition-colors">
            Plans
          </a>
          <a href="#trainers" className="hover:text-white transition-colors">
            Trainers
          </a>
          <a href="#timetable" className="hover:text-white transition-colors">
            Timetable
          </a>
          <a href="#bmi" className="hover:text-white transition-colors">
            BMI Calculator
          </a>
          <a href="#free-trial" className="hover:text-white transition-colors">
            Free Trial
          </a>
        </nav>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} Iconic Fitness World
        </p>
      </div>
    </footer>
  );
}
