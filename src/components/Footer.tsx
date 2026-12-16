import BrandMark from './BrandMark';
import Icon from './Icon';
import { event } from '@/data/event';

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="brand-rule h-[3px]" aria-hidden="true"></div>
      <div className="page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:py-16">
        <div>
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-3 rounded-sm"
            aria-label={`${event.name}, home`}
          >
            <BrandMark variant="lockup" height={56} />
            <span className="h-10 w-px bg-white/25" aria-hidden="true"></span>
            <span className="font-display text-lg font-bold" translate="no">
              Industry Night
            </span>
          </a>
          <p className="mt-4 max-w-sm text-mist">
            Run by the UC Irvine chapter of the Biomedical Engineering Society, a student
            organization in the Henry Samueli School of Engineering.
          </p>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-white">The event</h2>
          <dl className="mt-3 space-y-2 text-mist">
            <div>
              <dt className="sr-only">Date</dt>
              <dd className="num">{event.dateLong}</dd>
            </div>
            <div>
              <dt className="sr-only">Time</dt>
              <dd className="num">
                {event.startTime}–{event.endTime}
              </dd>
            </div>
            <div>
              <dt className="sr-only">Venue</dt>
              <dd>
                <a
                  href={event.mapUrl}
                  className="underline underline-offset-4 hover:text-white"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {event.room}, {event.venue}
                  <span className="sr-only"> (opens map in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-white">Contact</h2>
          <ul className="mt-3 space-y-1 text-mist">
            <li>
              <a
                href={`mailto:${event.contact.email}`}
                className="inline-flex min-h-11 items-center gap-2 hover:text-white"
              >
                <Icon name="mail" className="size-5" />
                <span className="break-all">{event.contact.email}</span>
              </a>
            </li>
            <li>
              <a
                href={event.social.instagram}
                className="inline-flex min-h-11 items-center gap-2 hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="instagram" className="size-5" />
                Instagram<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={event.social.linkedin}
                className="inline-flex min-h-11 items-center gap-2 hover:text-white"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="linkedin" className="size-5" />
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="page flex flex-col gap-1 py-3 text-[0.875rem] text-mist sm:flex-row sm:items-center sm:justify-between">
          <p className="num">© {event.year} UCI Biomedical Engineering Society</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
            <a href="/companies/" className="inline-flex min-h-11 items-center hover:text-white">
              For companies
            </a>
            <a href="/students/" className="inline-flex min-h-11 items-center hover:text-white">
              For students
            </a>
            <a
              href="/students/#gallery"
              className="inline-flex min-h-11 items-center hover:text-white"
            >
              Attending companies
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
