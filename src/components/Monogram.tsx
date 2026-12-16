import { initials } from '@/lib/format';

/** Company mark: the supplied logo if there is one, otherwise a monogram tile in the company's color. */
export default function Monogram({
  name,
  color,
  logo,
  logoAlt,
  size = 'md',
}: {
  name: string;
  color: string;
  logo?: string;
  logoAlt?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dims = {
    sm: 'size-10 text-sm',
    md: 'size-14 text-lg',
    lg: 'size-20 text-2xl sm:size-24 sm:text-3xl',
  }[size];
  if (logo) {
    // Logos are mostly wide wordmarks, so they get a 2:1 tile rather than a square.
    const box = {
      sm: 'h-10 w-20',
      md: 'h-14 w-28',
      lg: 'h-20 w-40 sm:h-24 sm:w-48',
    }[size];
    return (
      <img
        src={logo}
        alt={logoAlt ?? `${name} logo`}
        className={`${box} shrink-0 rounded-[var(--radius-tile)] border border-rule bg-white object-contain p-2`}
        width={size === 'lg' ? 192 : size === 'md' ? 112 : 80}
        height={size === 'lg' ? 96 : size === 'md' ? 56 : 40}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${dims} inline-flex shrink-0 items-center justify-center rounded-[var(--radius-tile)] font-display font-bold tracking-tight text-white`}
      style={{ backgroundColor: color }}
    >
      {initials(name)}
    </span>
  );
}
