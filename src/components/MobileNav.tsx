import Icon from './Icon';
import { navLinks, isCurrent } from './Header';

/**
 * Mobile menu, server-rendered with no React hydration: a native <details> disclosure.
 * Escape and click-outside closing come from a small inline script in BaseLayout.
 * The company CTA stays visible next to the toggle, except on student pages, where it
 * moves into the menu so students don't think they need to register.
 */
export default function MobileNav({ path }: { path: string }) {
  const studentPage = path.startsWith('/students');
  const links = [
    { href: '/', label: 'Home' },
    ...navLinks,
    { href: '/companies/register/', label: 'Register your company' },
  ];
  return (
    <div className="flex items-center gap-2">
      {!studentPage && (
        <a
          href="/companies/register/"
          className="inline-flex min-h-11 items-center rounded-[var(--radius-btn)] bg-accent px-3.5 font-display text-[0.9375rem] font-semibold text-ink"
        >
          Register
        </a>
      )}
      <details className="mobile-menu group">
        <summary
          className="inline-flex size-11 list-none items-center justify-center rounded-[var(--radius-btn)] border border-white/40 text-white"
          aria-label="Menu"
        >
          <Icon name="menu" className="size-6 group-open:hidden" />
          <Icon name="close" className="hidden size-6 group-open:block" />
        </summary>
        <nav
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b border-rule bg-white shadow-[var(--shadow-raise)]"
        >
          <ul className="page flex flex-col py-2">
            {links.map((l) => {
              const current =
                l.href === '/'
                  ? path === '/'
                  : isCurrent(path, l.href) &&
                    !(l.href === '/companies/' && path.startsWith('/companies/register'));
              return (
                <li key={l.href} className="border-b border-rule/60 last:border-0">
                  <a
                    href={l.href}
                    aria-current={current ? 'page' : undefined}
                    className={`flex min-h-12 items-center font-display text-lg font-semibold ${current ? 'text-brand' : 'text-ink'}`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </details>
    </div>
  );
}
