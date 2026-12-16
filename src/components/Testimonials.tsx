import { testimonials } from '@/data/event';

export default function Testimonials() {
  return (
    <div className="grid gap-x-10 gap-y-12 lg:grid-cols-3">
      {testimonials.map((t) => (
        <figure key={t.name} className="flex flex-col border-t-2 border-brand pt-6">
          <blockquote className="flex-1 text-lg leading-relaxed text-ink">
            <p>“{t.quote}”</p>
          </blockquote>
          <figcaption className="mt-6">
            <span className="block font-display font-semibold text-ink">{t.name}</span>
            <span className="block text-[0.9375rem] text-slate">
              {t.role}
              {t.org ? `, ${t.org}` : ''}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
