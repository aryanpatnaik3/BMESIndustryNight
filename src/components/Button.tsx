import Icon, { type IconName } from './Icon';

type Variant = 'accent' | 'brand' | 'outline' | 'outline-light';

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-btn)] px-5 py-2.5 font-display text-base font-semibold leading-tight transition-colors duration-150 cursor-pointer';

const variants: Record<Variant, string> = {
  accent: 'bg-accent text-ink hover:bg-accent-deep',
  brand: 'bg-brand text-white hover:bg-brand-deep',
  outline: 'border-2 border-brand text-brand hover:bg-brand hover:text-white',
  'outline-light': 'border-2 border-white/70 text-white hover:bg-white hover:text-ink',
};

export default function Button({
  href,
  children,
  variant = 'accent',
  icon,
  external = false,
  download = false,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: IconName;
  external?: boolean;
  download?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: '' } : {})}
    >
      {icon && <Icon name={icon} className="size-5" />}
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
