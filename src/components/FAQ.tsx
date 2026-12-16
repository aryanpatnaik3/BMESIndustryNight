import Icon from './Icon';

/** Native <details> accordion: keyboard and screen-reader friendly with no JavaScript. */
export default function FAQ({ items }: { items: ReadonlyArray<{ q: string; a: string }> }) {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-14 items-center justify-between gap-6 py-4 font-display text-lg font-semibold text-ink hover:text-brand">
            {item.q}
            <Icon
              name="chevronDown"
              className="size-5 text-brand transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <p className="max-w-[68ch] pb-6 text-slate">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
