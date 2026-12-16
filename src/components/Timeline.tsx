import { schedule } from '@/data/event';

/** The evening's schedule. A true sequence, so it is numbered by time. */
export default function Timeline() {
  return (
    <ol className="relative grid gap-0 md:grid-cols-5">
      {schedule.map((s, i) => (
        <li key={s.time} className="relative flex gap-4 pb-8 md:flex-col md:gap-0 md:pb-0 md:pr-6">
          {/* rail */}
          <span
            aria-hidden="true"
            className={`absolute top-3 left-[0.6875rem] h-full w-0.5 bg-rule md:top-[0.6875rem] md:left-3 md:h-0.5 md:w-full ${
              i === schedule.length - 1 ? 'hidden md:hidden' : ''
            }`}
          />
          <span
            aria-hidden="true"
            className={`relative z-10 mt-0.5 size-6 shrink-0 rounded-full border-[3px] ${
              i === 1 ? 'border-brand bg-accent' : 'border-brand bg-white'
            }`}
          />
          <div className="md:mt-5">
            <p className="num font-display text-xl font-bold text-brand">{s.time}</p>
            <h3 className="mt-1 text-lg">{s.title}</h3>
            <p className="mt-1.5 text-base text-slate">{s.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
