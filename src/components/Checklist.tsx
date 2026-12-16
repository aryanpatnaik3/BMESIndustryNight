import Icon from './Icon';

export default function Checklist({ items }: { items: ReadonlyArray<string> }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-open-bg text-open">
            <Icon name="check" className="size-4" />
          </span>
          <span className="text-ink">{item}</span>
        </li>
      ))}
    </ul>
  );
}
