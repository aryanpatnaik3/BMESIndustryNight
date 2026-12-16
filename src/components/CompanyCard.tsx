import Monogram from './Monogram';
import TableMarker from './TableMarker';
import SaveIcon from './SaveIcon';
import type { GalleryCompany } from '@/lib/companies';
import { plural } from '@/lib/format';

export default function CompanyCard({
  c,
  saved = false,
  onToggleSave,
}: {
  c: GalleryCompany;
  saved?: boolean;
  onToggleSave?: () => void;
}) {
  const sponsor = c.tier === 'Platinum' || c.tier === 'Gold';
  return (
    <article className="group relative flex h-full flex-col rounded-[var(--radius-tile)] border border-rule bg-white p-5 shadow-[var(--shadow-raise)] transition-[box-shadow,border-color] duration-200 hover:border-brand/40 hover:shadow-[var(--shadow-raise-hover)]">
      <div className="flex items-start gap-4">
        <Monogram name={c.name} color={c.brandColor} logo={c.logo} logoAlt={c.logoAlt} />
        <div className="min-w-0 flex-1">
          <h3 className="text-xl leading-snug">
            <a
              href={`/students/${c.slug}/`}
              className="after:absolute after:inset-0 after:rounded-[var(--radius-tile)] group-hover:text-brand"
            >
              {c.name}
            </a>
          </h3>
          <p className="mt-0.5 text-[0.9375rem] text-slate">{c.industry}</p>
          {sponsor && <p className="text-[0.875rem] font-semibold text-brand">{c.tier} sponsor</p>}
        </div>
      </div>
      <p className="mt-4 flex-1 text-base text-ink">{c.tagline}</p>
      <div className="mt-5 flex items-center gap-3 border-t border-rule pt-4 text-[0.9375rem]">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2">
          <TableMarker table={c.table} />
          {c.openNow > 0 ? (
            <span className="num inline-flex items-center rounded-full bg-open-bg px-2.5 py-0.5 font-semibold text-open">
              {plural(c.openNow, 'role')} open now
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full bg-soon-bg px-2.5 py-0.5 font-semibold text-soon">
              Roles opening soon
            </span>
          )}
        </div>
        {onToggleSave && (
          <button
            type="button"
            onClick={onToggleSave}
            aria-label={saved ? `Saved. Remove ${c.name} from your list` : `Save ${c.name} to your list`}
            className={`relative z-10 -my-2 -mr-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-[var(--radius-btn)] px-2 font-display font-semibold transition-colors ${
              saved ? 'text-brand' : 'text-slate hover:text-brand'
            }`}
          >
            <SaveIcon filled={saved} />
            {saved ? 'Saved' : 'Save'}
          </button>
        )}
      </div>
    </article>
  );
}
