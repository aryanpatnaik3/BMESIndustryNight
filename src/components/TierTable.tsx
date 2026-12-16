import Icon from './Icon';
import { tiers, tierFeatureRows } from '@/data/event';
import { formatPrice } from '@/lib/format';

function Value({ v }: { v: string | boolean }) {
  if (v === true)
    return (
      <span className="inline-flex items-center gap-1.5 text-open">
        <Icon name="check" className="size-5" />
        <span className="sr-only">Included</span>
      </span>
    );
  if (v === false)
    return (
      <span className="inline-flex items-center text-slate/70">
        <Icon name="minus" className="size-5" />
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className="num">{v}</span>;
}

const featured = 'Gold';

/** Comparison table on large screens; one panel per tier on small screens. */
export default function TierTable() {
  return (
    <>
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Sponsorship tiers compared</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="w-[22%] pb-4 align-bottom font-display text-base font-semibold text-slate"
              >
                Benefit
              </th>
              {tiers.map((t) => (
                <th
                  key={t.name}
                  scope="col"
                  className={`px-4 pt-5 pb-4 align-bottom ${t.name === featured ? 'rounded-t-[var(--radius-tile)] bg-ink text-white' : ''}`}
                >
                  {t.name === featured && (
                    <span className="mb-2 inline-block rounded-full bg-accent px-2.5 py-0.5 text-[0.875rem] font-semibold text-ink">
                      Most popular
                    </span>
                  )}
                  <span className="block font-display text-xl font-bold">{t.name}</span>
                  <span
                    className={`num block font-display text-[2.4375rem] leading-tight font-semibold ${t.name === featured ? 'text-white' : 'text-ink'}`}
                  >
                    {formatPrice(t.price)}
                  </span>
                  <span
                    className={`mt-1 block text-[0.9375rem] font-normal ${t.name === featured ? 'text-mist' : 'text-slate'}`}
                  >
                    {t.blurb}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tierFeatureRows.map((row) => (
              <tr key={row} className="border-t border-rule">
                <th
                  scope="row"
                  className="py-3.5 pr-4 font-display text-base font-semibold text-ink"
                >
                  {row}
                </th>
                {tiers.map((t) => (
                  <td
                    key={t.name}
                    className={`px-4 py-3.5 text-base ${
                      t.name === featured ? `bg-tint font-medium ` : 'text-ink'
                    }`}
                  >
                    <Value v={t.features[row]} />
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {tiers.map((t) => (
                <td
                  key={t.name}
                  className={`px-4 pt-5 pb-5 ${t.name === featured ? 'rounded-b-[var(--radius-tile)] bg-tint' : ''}`}
                >
                  <a
                    href={`/companies/register/?tier=${t.name.toLowerCase()}`}
                    className={`inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-btn)] px-4 font-display text-[0.9375rem] font-semibold transition-colors ${
                      t.name === featured
                        ? 'bg-accent text-ink hover:bg-accent-deep'
                        : 'border-2 border-brand text-brand hover:bg-brand hover:text-white'
                    }`}
                  >
                    Choose {t.name}
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:hidden">
        {tiers.map((t) => (
          <li
            key={t.name}
            className={`rounded-[var(--radius-tile)] border p-5 ${t.name === featured ? 'border-ink bg-ink text-white' : 'border-rule bg-white'}`}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl">{t.name}</h3>
              {t.name === featured && (
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-[0.875rem] font-semibold text-ink">
                  Most popular
                </span>
              )}
            </div>
            <p className="num mt-1 font-display text-[2.4375rem] leading-tight font-semibold">
              {formatPrice(t.price)}
            </p>
            <p
              className={`mt-1 text-[0.9375rem] ${t.name === featured ? 'text-mist' : 'text-slate'}`}
            >
              {t.blurb}
            </p>
            <dl
              className={`mt-4 divide-y ${t.name === featured ? 'divide-white/15' : 'divide-rule'}`}
            >
              {tierFeatureRows.map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between gap-4 py-2.5 text-[0.9375rem]"
                >
                  <dt className={t.name === featured ? 'text-mist' : 'text-slate'}>{row}</dt>
                  <dd className="text-right font-medium">
                    {t.features[row] === true ? (
                      <span
                        className={`inline-flex ${t.name === featured ? 'text-accent' : 'text-open'}`}
                      >
                        <Icon name="check" className="size-5" />
                        <span className="sr-only">Included</span>
                      </span>
                    ) : t.features[row] === false ? (
                      <span
                        className={`inline-flex ${t.name === featured ? 'text-mist' : 'text-slate/70'}`}
                      >
                        <Icon name="minus" className="size-5" />
                        <span className="sr-only">Not included</span>
                      </span>
                    ) : (
                      <span className="num">{t.features[row]}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href={`/companies/register/?tier=${t.name.toLowerCase()}`}
              className={`mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-btn)] px-4 font-display font-semibold transition-colors ${
                t.name === featured
                  ? 'bg-accent text-ink hover:bg-accent-deep'
                  : 'border-2 border-brand text-brand hover:bg-brand hover:text-white'
              }`}
            >
              Choose {t.name}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
