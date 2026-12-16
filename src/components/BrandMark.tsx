/**
 * The BMES at UCI logo, cropped from branding/ by scripts/make-brand-assets.py.
 * The art has a white gear and wordmark, so it is only ever placed on a dark surface.
 * variant "lockup" = gear + "BMES at UCI"; "mark" = the gear alone (tight spaces).
 */
export default function BrandMark({
  variant = 'lockup',
  height = 40,
  className = '',
  alt = '',
}: {
  variant?: 'lockup' | 'mark';
  height?: number;
  className?: string;
  alt?: string;
}) {
  const base = `/brand/bmes-uci-${variant}`;
  const ratio = variant === 'lockup' ? 208 / 96 : 1;
  return (
    <picture>
      <source type="image/webp" srcSet={`${base}@1x.webp 1x, ${base}@2x.webp 2x`} />
      <img
        src={`${base}@2x.png`}
        alt={alt}
        width={Math.round(height * ratio)}
        height={height}
        className={`block shrink-0 ${className}`}
        decoding="async"
      />
    </picture>
  );
}
