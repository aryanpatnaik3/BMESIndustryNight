import { deadlines } from '@/data/event';

export default function DeadlineList({ dark = false }: { dark?: boolean }) {
  return (
    <dl className={`divide-y ${dark ? 'divide-white/15' : 'divide-rule'}`}>
      {deadlines.map((d) => (
        <div key={d.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3 first:pt-0 last:pb-0">
          <dt
            className={`num font-display text-base font-bold ${dark ? 'text-accent' : 'text-brand'}`}
          >
            {d.date}
          </dt>
          <dd>
            <span
              className={`block font-display font-semibold ${dark ? 'text-white' : 'text-ink'}`}
            >
              {d.label}
            </span>
            <span className={`block text-[0.9375rem] ${dark ? 'text-mist' : 'text-slate'}`}>
              {d.note}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
