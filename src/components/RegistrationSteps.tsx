import { registrationSteps } from '@/data/event';

/** A true four-step sequence, so numbered markers are appropriate here. */
export default function RegistrationSteps() {
  return (
    <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {registrationSteps.map((s, i) => (
        <li key={s.title} className="border-t-2 border-ink pt-5">
          <span
            className="num font-display text-[1.5625rem] font-bold text-brand"
            aria-hidden="true"
          >
            {i + 1}
          </span>
          <h3 className="mt-2 text-xl">
            <span className="sr-only">Step {i + 1}: </span>
            {s.title}
          </h3>
          <p className="mt-2 text-base text-slate">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}
