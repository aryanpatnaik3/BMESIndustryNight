import BrandMark from './BrandMark';
import { event } from '@/data/event';

export const navLinks = [
  { href: '/companies/', label: 'For companies' },
  { href: '/students/', label: 'For students' },
];

export const isCurrent = (path: string, href: string) => path === href || path.startsWith(href);

export default function Header({ path, mobileNav }: { path: string; mobileNav?: React.ReactNode }) {
  return (
    <header className="on-dark sticky top-0 z-40 bg-ink text-white">
      <div className="page flex h-16 items-center gap-3 sm:gap-4 lg:h-[4.5rem]">
        <a
          href="/"
          className="flex min-h-11 items-center gap-3 rounded-sm"
          aria-label={`${event.name}, home`}
        >
          <BrandMark variant="mark" height={36} className="sm:hidden" />
          <BrandMark variant="lockup" height={48} className="hidden sm:block" />
          <span
            className="h-9 w-px shrink-0 bg-white/25 max-sm:hidden"
            aria-hidden="true"
          ></span>
          <span className="font-display text-[1.0625rem] leading-tight font-bold tracking-tight">
            <span className="block" translate="no">
              Industry Night
            </span>
            <span className="num block text-[0.875rem] font-medium text-mist">
              {event.dateShort}
            </span>
          </span>
        </a>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const current = isCurrent(path, l.href);
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={current ? 'page' : undefined}
                className={`relative flex min-h-11 items-center rounded-md px-3.5 font-display text-base font-semibold transition-colors hover:text-white ${
                  current
                    ? 'text-white after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:bg-accent'
                    : 'text-mist'
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <a
            href="/companies/register/"
            className="ml-3 inline-flex min-h-11 items-center rounded-[var(--radius-btn)] bg-accent px-4 font-display text-base font-semibold text-ink transition-colors hover:bg-accent-deep"
          >
            Register your company
          </a>
        </nav>
        <div className="ml-auto md:hidden">{mobileNav}</div>
      </div>
      <div className="brand-rule h-[3px]" aria-hidden="true"></div>
    </header>
  );
}
