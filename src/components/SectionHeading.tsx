export default function SectionHeading({
  id,
  title,
  intro,
  className = '',
  dark = false,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2
        id={id}
        className={`text-[1.9375rem] sm:text-[2.4375rem] ${dark ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg ${dark ? 'text-mist' : 'text-slate'}`}>{intro}</p>}
    </div>
  );
}
