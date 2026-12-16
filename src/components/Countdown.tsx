/**
 * Days until the event. Rendered empty and hidden at build time so it can never show a
 * stale number; a small inline script in BaseLayout fills it in on load (no React hydration).
 */
export default function Countdown({
  dateISO,
  className = '',
}: {
  dateISO: string;
  className?: string;
}) {
  return (
    <span data-countdown={`${dateISO}T17:30:00-08:00`} hidden className={`num ${className}`} />
  );
}
