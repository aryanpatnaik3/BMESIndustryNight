/** A tiny plan glyph + table number: the floor-plan motif, carried onto company tiles and pages. */
export default function TableMarker({
  table,
  className = '',
}: {
  table?: number;
  className?: string;
}) {
  if (!table) return null;
  return (
    <span
      className={`num inline-flex items-center gap-1.5 font-display font-semibold text-ink ${className}`}
    >
      <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="6"
          height="6"
          rx="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.45"
        />
        <rect x="9" y="1" width="6" height="6" rx="1" fill="var(--color-brand)" />
        <rect
          x="1"
          y="9"
          width="6"
          height="6"
          rx="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.45"
        />
        <rect
          x="9"
          y="9"
          width="6"
          height="6"
          rx="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.45"
        />
      </svg>
      Table {table}
    </span>
  );
}
