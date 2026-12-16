import { stats } from '@/data/event';

export default function StatStrip() {
  return (
    <section aria-label="Industry Night by the numbers" className="border-b border-rule bg-white">
      <dl className="page grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse justify-end gap-2 py-8 pr-4 lg:py-10 ${i % 2 === 1 ? 'border-l border-rule pl-5 sm:pl-8' : ''} ${
              i >= 2 ? 'border-t border-rule lg:border-t-0' : ''
            } ${i === 2 ? 'lg:border-l lg:pl-8' : ''}`}
          >
            <dt className="text-base leading-snug text-slate">{s.label}</dt>
            <dd className="num font-display text-[2.4375rem] leading-none font-semibold text-ink lg:text-[3.0625rem]">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
