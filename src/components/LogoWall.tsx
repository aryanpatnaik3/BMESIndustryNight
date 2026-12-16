import Monogram from './Monogram';
import type { GalleryCompany } from '@/lib/companies';

export default function LogoWall({ companies }: { companies: GalleryCompany[] }) {
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-tile)] border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
      {companies.map((c) => (
        <li key={c.slug} className="bg-white">
          <a
            href={`/students/${c.slug}/`}
            className="group flex h-full min-h-20 items-center gap-3.5 p-4 transition-colors hover:bg-tint"
          >
            <Monogram
              name={c.name}
              color={c.brandColor}
              logo={c.logo}
              logoAlt={c.logoAlt}
              size="sm"
            />
            <span className="min-w-0">
              <span className="block font-display font-semibold leading-snug text-ink group-hover:text-brand">
                {c.name}
              </span>
              <span className="block text-[0.875rem] text-slate">{c.industry}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
