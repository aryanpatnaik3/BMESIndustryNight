import Icon from './Icon';
import { positionStatuses } from '@/lib/taxonomy';

type Position = {
  title: string;
  type: string;
  status: string;
  location?: string;
  link?: string;
  deadline?: string;
};

const statusCopy: Record<string, { heading: string; empty: string; tone: string }> = {
  'Open now': { heading: 'Open now', empty: '', tone: 'bg-open-bg text-open' },
  'Opening soon': { heading: 'Opening soon', empty: '', tone: 'bg-soon-bg text-soon' },
  Future: { heading: 'Later this year', empty: '', tone: 'bg-tint text-slate' },
};

export default function PositionList({
  positions,
  company,
}: {
  positions: Position[];
  company: string;
}) {
  if (positions.length === 0) {
    return (
      <p className="rounded-[var(--radius-tile)] bg-tint p-5 text-slate">
        {company} hasn’t listed specific roles yet. Ask the representatives at their table what
        they’re hiring for.
      </p>
    );
  }
  return (
    <div className="space-y-8">
      {positionStatuses.map((status) => {
        const group = positions.filter((p) => p.status === status);
        if (group.length === 0) return null;
        const s = statusCopy[status];
        return (
          <section key={status} aria-labelledby={`pos-${status.replace(/\s/g, '-')}`}>
            <h3
              id={`pos-${status.replace(/\s/g, '-')}`}
              className="flex items-center gap-2.5 text-lg"
            >
              <span
                className={`num inline-flex min-w-7 justify-center rounded-full px-2 py-0.5 text-[0.875rem] font-bold ${s.tone}`}
              >
                {group.length}
              </span>
              {s.heading}
            </h3>
            <ul className="mt-3 divide-y divide-rule rounded-[var(--radius-tile)] border border-rule">
              {group.map((p) => (
                <li
                  key={p.title}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <div className="min-w-0">
                    <p className="font-display text-[1.0625rem] font-semibold text-ink">
                      {p.title}
                    </p>
                    <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-slate">
                      <span>{p.type}</span>
                      {p.location && (
                        <span className="inline-flex items-center gap-1">
                          <Icon name="pin" className="size-4" />
                          {p.location}
                        </span>
                      )}
                      {p.deadline && (
                        <span className="num inline-flex items-center gap-1">
                          <Icon name="clock" className="size-4" />
                          {/^\w{3} \d/.test(p.deadline) ? `Apply by ${p.deadline}` : p.deadline}
                        </span>
                      )}
                    </p>
                  </div>
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-[var(--radius-btn)] border-2 border-brand px-4 font-display text-[0.9375rem] font-semibold text-brand transition-colors hover:bg-brand hover:text-white sm:self-center"
                    >
                      Apply
                      <Icon name="external" className="size-4" />
                      <span className="sr-only">to {p.title} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="shrink-0 text-[0.9375rem] text-slate">
                      Not open for applications yet
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
