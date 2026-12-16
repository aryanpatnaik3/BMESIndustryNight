import { useEffect, useMemo, useRef, useState } from 'react';
import CompanyCard from './CompanyCard';
import Icon from './Icon';
import type { GalleryCompany } from '@/lib/companies';
import { industries, positionTypes } from '@/lib/taxonomy';
import { SAVED_KEY, readSaved, writeSaved } from '@/lib/saved';

type Sort = 'name' | 'open';
type State = {
  q: string;
  ind: string[];
  type: string[];
  open: boolean;
  major: string;
  saved: boolean;
  sort: Sort;
};

const DEFAULT: State = {
  q: '',
  ind: [],
  type: [],
  open: false,
  major: '',
  saved: false,
  sort: 'name',
};
const sortLabels: Record<Sort, string> = {
  name: 'Name, A–Z',
  open: 'Most open roles',
};

function readUrl(): State {
  const p = new URLSearchParams(window.location.search);
  const list = (k: string) => (p.get(k) ? p.get(k)!.split(',').filter(Boolean) : []);
  const sort = p.get('sort') as Sort | null;
  return {
    q: p.get('q') ?? '',
    ind: list('industry').filter((v) => (industries as readonly string[]).includes(v)),
    type: list('type').filter((v) => (positionTypes as readonly string[]).includes(v)),
    open: p.get('open') === '1',
    major: p.get('major') ?? '',
    saved: p.get('saved') === '1',
    sort: sort && sort in sortLabels ? sort : 'name',
  };
}

function writeUrl(s: State) {
  const p = new URLSearchParams();
  if (s.q) p.set('q', s.q);
  if (s.ind.length) p.set('industry', s.ind.join(','));
  if (s.type.length) p.set('type', s.type.join(','));
  if (s.open) p.set('open', '1');
  if (s.major) p.set('major', s.major);
  if (s.saved) p.set('saved', '1');
  if (s.sort !== 'name') p.set('sort', s.sort);
  const qs = p.toString();
  window.history.replaceState(
    null,
    '',
    `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`,
  );
}

function Chip({
  pressed,
  onClick,
  children,
  count,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
  count: number;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-[0.9375rem] font-medium transition-colors duration-150 ${
        pressed
          ? 'border-brand bg-brand text-white'
          : 'border-control bg-white text-ink hover:border-brand hover:text-brand'
      }`}
    >
      {pressed && <Icon name="check" className="size-4" />}
      {children}
      <span className={`num text-[0.875rem] ${pressed ? 'text-white/85' : 'text-slate'}`}>
        {count}
      </span>
    </button>
  );
}

const matches = (c: GalleryCompany, q: string) =>
  q
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => c.searchText.includes(w));

/**
 * `past`: the gallery shows last year's attendees (launch phase). They have no roles, tables or
 * majors yet, so the role filters and sort are hidden and cards say which year they attended.
 */
export default function CompanyGallery({
  companies,
  past = false,
}: {
  companies: GalleryCompany[];
  past?: boolean;
}) {
  const [s, setS] = useState<State>(DEFAULT);
  const [ready, setReady] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const resultsRef = useRef<HTMLParagraphElement>(null);

  // Restore filters from the URL and the saved list after hydration (the server renders the unfiltered list).
  useEffect(() => {
    setS(readUrl());
    setSaved(readSaved());
    setReady(true);
    const onStorage = (e: StorageEvent) => e.key === SAVED_KEY && setSaved(readSaved());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  useEffect(() => {
    if (ready) writeUrl(s);
  }, [s, ready]);

  const toggleSaved = (slug: string) =>
    setSaved((prev) => {
      const next = prev.includes(slug) ? prev.filter((x) => x !== slug) : [...prev, slug];
      writeSaved(next);
      return next;
    });

  const majors = useMemo(
    () => [...new Set(companies.flatMap((c) => c.majors))].sort(),
    [companies],
  );
  const usedIndustries = useMemo(
    () => industries.filter((i) => companies.some((c) => c.industry === i)),
    [companies],
  );
  const q = s.q.trim().toLowerCase();

  const results = useMemo(() => {
    const list = companies.filter(
      (c) =>
        (!q || matches(c, q)) &&
        (s.ind.length === 0 || s.ind.includes(c.industry)) &&
        (s.type.length === 0 || s.type.some((t) => c.positionTypes.includes(t))) &&
        (!s.open || c.openNow > 0) &&
        (!s.major || c.majors.includes(s.major)) &&
        (!s.saved || saved.includes(c.slug)),
    );
    const byName = (a: GalleryCompany, b: GalleryCompany) => a.name.localeCompare(b.name);
    return list.sort((a, b) =>
      s.sort === 'open' ? b.openNow - a.openNow || byName(a, b) : byName(a, b),
    );
  }, [companies, s, q, saved]);

  const toggle = (key: 'ind' | 'type', v: string) =>
    setS((prev) => ({
      ...prev,
      [key]: prev[key].includes(v) ? prev[key].filter((x) => x !== v) : [...prev[key], v],
    }));
  const filterCount =
    s.ind.length + s.type.length + (s.open ? 1 : 0) + (s.major ? 1 : 0) + (s.saved ? 1 : 0);
  const clearFilters = () => setS((prev) => ({ ...DEFAULT, q: prev.q, sort: prev.sort }));
  const clearAll = () => setS((prev) => ({ ...DEFAULT, sort: prev.sort }));
  const typeHint =
    q && !past
      ? positionTypes.find(
          (t) => t.toLowerCase().startsWith(q.replace(/s$/, '')) && !s.type.includes(t),
        )
      : undefined;

  const showResults = () => {
    setPanelOpen(false);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[16.5rem_1fr]">
      {/* Search + sort */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end lg:col-start-2 lg:row-start-1">
        <div className="flex-1">
          <label htmlFor="company-search" className="font-display text-base font-semibold text-ink">
            Search companies
          </label>
          <div className="relative mt-2">
            <Icon
              name="search"
              className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-slate"
            />
            <input
              id="company-search"
              name="q"
              type="search"
              value={s.q}
              onChange={(e) => setS({ ...s, q: e.target.value })}
              placeholder={past ? 'Company, industry or keyword…' : 'Role, major or company…'}
              autoComplete="off"
              spellCheck={false}
              className="min-h-11 w-full rounded-[var(--radius-btn)] border border-control bg-white py-2 pr-3 pl-10 text-base text-ink placeholder:text-slate"
            />
          </div>
        </div>
        <div className="flex gap-3">
          <div className={`flex-1 sm:w-48 sm:flex-none ${past ? 'hidden' : ''}`}>
            <label htmlFor="sort" className="font-display text-base font-semibold text-ink">
              Sort by
            </label>
            <div className="relative mt-2">
              <select
                id="sort"
                name="sort"
                value={s.sort}
                onChange={(e) => setS({ ...s, sort: e.target.value as Sort })}
                className="min-h-11 w-full cursor-pointer appearance-none rounded-[var(--radius-btn)] border border-control bg-white py-2 pr-10 pl-3 text-base text-ink"
              >
                {(Object.keys(sortLabels) as Sort[]).map((k) => (
                  <option key={k} value={k}>
                    {sortLabels[k]}
                  </option>
                ))}
              </select>
              <Icon
                name="chevronDown"
                className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-slate"
              />
            </div>
          </div>
          <button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="company-filters"
            onClick={() => setPanelOpen((o) => !o)}
            className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-btn)] border border-control bg-white px-4 font-display text-base font-semibold text-ink lg:hidden"
          >
            <Icon name="sliders" className="size-5" />
            Filters
            {filterCount > 0 && (
              <span className="num inline-flex min-w-6 justify-center rounded-full bg-brand px-1.5 text-[0.875rem] text-white">
                {filterCount}
                <span className="sr-only"> active</span>
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Filters: one panel. A sidebar on large screens, a collapsible panel below that. */}
      <aside
        id="company-filters"
        aria-label="Filter companies"
        className={`${panelOpen ? 'block' : 'hidden'} rounded-[var(--radius-tile)] border border-rule bg-tint p-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block lg:border-0 lg:bg-transparent lg:p-0`}
      >
        <div className="space-y-6 lg:sticky lg:top-24">
          <fieldset>
            <legend className="font-display text-base font-semibold text-ink">Show</legend>
            <label
              className={`mt-1.5 min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem] text-ink ${past ? 'hidden' : 'flex'}`}
            >
              <input
                type="checkbox"
                checked={s.open}
                onChange={(e) => setS({ ...s, open: e.target.checked })}
                className="size-5 cursor-pointer accent-brand"
              />
              Hiring now
            </label>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem] text-ink">
              <input
                type="checkbox"
                checked={s.saved}
                onChange={(e) => setS({ ...s, saved: e.target.checked })}
                className="size-5 cursor-pointer accent-brand"
              />
              My saved companies
              <span className="num text-slate">{saved.length}</span>
            </label>
          </fieldset>
          <fieldset>
            <legend className="font-display text-base font-semibold text-ink">Industry</legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {usedIndustries.map((i) => (
                <Chip
                  key={i}
                  pressed={s.ind.includes(i)}
                  onClick={() => toggle('ind', i)}
                  count={companies.filter((c) => c.industry === i).length}
                >
                  {i}
                </Chip>
              ))}
            </div>
          </fieldset>
          {!past && (
            <details className="group" open={s.type.length > 0 || !!s.major || undefined}>
              <summary className="flex min-h-11 items-center justify-between font-display text-base font-semibold text-ink hover:text-brand">
                More filters
                <Icon
                  name="chevronDown"
                  className="size-5 text-brand transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="mt-3 space-y-6">
                <fieldset>
                  <legend className="font-display text-[0.9375rem] font-semibold text-ink">
                    Role type
                  </legend>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {positionTypes.map((t) => (
                      <Chip
                        key={t}
                        pressed={s.type.includes(t)}
                        onClick={() => toggle('type', t)}
                        count={companies.filter((c) => c.positionTypes.includes(t)).length}
                      >
                        {t}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label
                    htmlFor="major"
                    className="font-display text-[0.9375rem] font-semibold text-ink"
                  >
                    Your major
                  </label>
                  <div className="relative mt-2.5">
                    <select
                      id="major"
                      name="major"
                      value={s.major}
                      onChange={(e) => setS({ ...s, major: e.target.value })}
                      className="min-h-11 w-full cursor-pointer appearance-none rounded-[var(--radius-btn)] border border-control bg-white py-2 pr-10 pl-3 text-base text-ink"
                    >
                      <option value="">Any major</option>
                      {majors.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="chevronDown"
                      className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-slate"
                    />
                  </div>
                </div>
              </div>
            </details>
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {filterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-11 font-display text-base font-semibold text-brand underline underline-offset-4"
              >
                Clear filters
              </button>
            )}
            <button
              type="button"
              onClick={showResults}
              className="num inline-flex min-h-11 flex-1 items-center justify-center rounded-[var(--radius-btn)] bg-brand px-5 font-display font-semibold text-white hover:bg-brand-deep lg:hidden"
            >
              Show {results.length} {results.length === 1 ? 'company' : 'companies'}
            </button>
          </div>
        </div>
      </aside>

      {/* Results */}
      <div className="min-w-0 lg:col-start-2 lg:row-start-2">
        <p
          ref={resultsRef}
          className="num scroll-mt-24 text-base text-slate"
          aria-live="polite"
          aria-atomic="true"
        >
          {results.length === companies.length
            ? `Showing all ${companies.length} companies`
            : `Showing ${results.length} of ${companies.length} companies`}
        </p>

        {results.length > 0 ? (
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((c) => (
              <li key={c.slug}>
                <CompanyCard
                  c={c}
                  past={past}
                  saved={saved.includes(c.slug)}
                  onToggleSave={ready ? () => toggleSaved(c.slug) : undefined}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-[var(--radius-tile)] border border-dashed border-control bg-white px-6 py-12 text-center">
            <p className="font-display text-xl font-semibold text-ink">
              {s.saved && saved.length === 0
                ? 'You haven’t saved any companies yet.'
                : q
                  ? `No companies match “${s.q.trim()}”${filterCount ? ' with these filters' : ''}.`
                  : 'No companies match these filters.'}
            </p>
            <p className="mt-2 text-slate">
              {s.saved && saved.length === 0
                ? 'Use “Save” on a company to build your list for the night.'
                : typeHint
                  ? `Looking for ${typeHint.toLowerCase()} roles? Try the role type filter instead.`
                  : 'Try a broader search term or remove a filter.'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {typeHint && (
                <button
                  type="button"
                  onClick={() => setS({ ...s, q: '', type: [...s.type, typeHint] })}
                  className="inline-flex min-h-11 items-center rounded-[var(--radius-btn)] bg-brand px-5 font-display font-semibold text-white hover:bg-brand-deep"
                >
                  Show {typeHint.toLowerCase()} roles
                </button>
              )}
              {q && filterCount > 0 && (
                <button
                  type="button"
                  onClick={() => setS({ ...s, q: '' })}
                  className="inline-flex min-h-11 items-center rounded-[var(--radius-btn)] border-2 border-brand px-5 font-display font-semibold text-brand hover:bg-brand hover:text-white"
                >
                  Clear search only
                </button>
              )}
              <button
                type="button"
                onClick={clearAll}
                className={`inline-flex min-h-11 items-center rounded-[var(--radius-btn)] px-5 font-display font-semibold ${
                  typeHint
                    ? 'border-2 border-brand text-brand hover:bg-brand hover:text-white'
                    : 'bg-brand text-white hover:bg-brand-deep'
                }`}
              >
                Clear search and filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
