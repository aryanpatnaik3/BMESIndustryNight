import Icon from './Icon';
import { initials } from '@/lib/format';

type Rep = {
  name: string;
  title: string;
  photo?: string;
  linkedin?: string;
  email?: string;
  uciAlum?: boolean;
};

export default function RepCard({ rep }: { rep: Rep }) {
  return (
    <li className="flex gap-4 py-4 first:pt-0 last:pb-0">
      {rep.photo ? (
        <img
          src={rep.photo}
          alt=""
          width={56}
          height={56}
          className="size-14 shrink-0 rounded-full object-cover"
          loading="lazy"
        />
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-tint font-display text-lg font-bold text-brand"
        >
          {initials(rep.name)}
        </span>
      )}
      <div className="min-w-0">
        <p className="font-display text-[1.0625rem] font-semibold text-ink">{rep.name}</p>
        <p className="text-[0.9375rem] text-slate">{rep.title}</p>
        {rep.uciAlum && (
          <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-accent/35 px-2.5 py-0.5 text-[0.875rem] font-semibold text-ink">
            <Icon name="graduation" className="size-4" />
            UCI alum
          </p>
        )}
        {(rep.linkedin || rep.email) && (
          <div className="mt-1 flex flex-wrap gap-x-4">
            {rep.linkedin && (
              <a
                href={rep.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand hover:underline"
              >
                <Icon name="linkedin" className="size-4" />
                LinkedIn
                <span className="sr-only"> profile for {rep.name} (opens in a new tab)</span>
              </a>
            )}
            {rep.email && (
              <a
                href={`mailto:${rep.email}`}
                className="inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-brand hover:underline"
              >
                <Icon name="mail" className="size-4" />
                Email<span className="sr-only"> {rep.name}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
