/**
 * Event-wide facts. To roll the site over to a new year, update this file
 * and the files in src/content/companies/. See CONTRIBUTING.md.
 */

export const event = {
  name: 'BMES Industry Night',
  year: 2027,
  dateISO: '2027-02-17',
  dateLong: 'Wednesday, February 17, 2027',
  dateShort: 'Feb 17, 2027',
  // Non-breaking spaces keep "PM" attached to its time.
  startTime: '4:30 PM',
  endTime: '7:30 PM',
  checkInTime: '3:30 PM',
  /** Tables drawn on the floor-plan graphic (8 × 4). TODO: confirm the real count. */
  tableCount: 32,
  venue: 'UCI Student Center',
  room: 'Pacific Ballroom',
  address: '311 W Peltason Dr, Irvine, CA 92697',
  mapUrl: 'https://maps.google.com/?q=UCI+Student+Center+Pacific+Ballroom+Irvine+CA',
  /**
   * The company registration Google Form. It requires a Google sign-in (file upload), which
   * Google won't show inside an iframe, so the site links to it in a new tab.
   */
  registrationFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSf9dg4t8xMP3xRAQ2L85AzVjS4o-URmMKnMMk02VF-N9Tw1ag/viewform',
  contact: {
    names: ['Aryan Patnaik', 'Skyler Greenland'],
    role: 'Industry Correspondents, BMES at UCI',
    email: 'bmes@uci.edu',
  },
  social: {
    instagram: 'https://www.instagram.com/bmes_uci/',
    linkedin: 'https://www.linkedin.com/in/bmesatucirvine/',
    facebook: 'https://www.facebook.com/BMES.UCI/',
  },
} as const;

/** True when a registration form URL is set. Without one, the site falls back to email. */
export const formReady = event.registrationFormUrl.startsWith('https://docs.google.com/forms/');
/**
 * Launch switch.
 * - 'launch': deploy before sign-ups. The home floor plan shows every table open, the student
 *   gallery shows last year's companies, and the student table map is hidden.
 * - 'live': the gallery shows this year's companies (files with `year: event.year`), booked
 *   tables come from their `table:` numbers, and the maps are shown.
 */
export const phase = 'launch' as 'launch' | 'live';
export const pastYear = 2026;

export const site = {
  live: phase === 'live',
  galleryYear: phase === 'live' ? event.year : pastYear,
  showBookings: phase === 'live',
  showStudentMap: phase === 'live',
};

/** Home-page stats. Only facts we can stand behind. */
export const stats = [
  { value: '200+', label: 'students at Industry Night 2026' },
  { value: '20', label: 'companies and programs in 2026' },
  { value: '$0', label: 'to exhibit. Registration is free.' },
  { value: '3', label: 'hours of face-to-face networking' },
] as const;

export const schedule = [
  {
    time: '3:30 PM',
    title: 'Company check-in',
    detail: 'Check in at the Pacific Ballroom and set up your table. BMES officers are there to help.',
  },
  {
    time: '4:30 PM',
    title: 'Doors open to students',
    detail: 'Students arrive with résumés and questions. Open networking at every table.',
  },
  {
    time: '7:30 PM',
    title: 'Close',
    detail: 'Pack up at your own pace. We’ll help carry anything back to your car.',
  },
] as const;

/** What every company gets, at no cost. */
export const included = [
  {
    icon: 'ticket',
    title: 'Free registration',
    detail: 'No fees, no tiers. Every company gets the same table and the same access to students.',
  },
  {
    icon: 'table',
    title: 'A 6 ft × 30 in table',
    detail: 'Set up and waiting for you in the Pacific Ballroom.',
  },
  {
    icon: 'users',
    title: 'Two chairs',
    detail: 'For your representatives. Tell us if you need more and we’ll do our best.',
  },
  {
    icon: 'shirt',
    title: 'A tablecloth if you need one',
    detail: 'We recommend bringing your own. If you can’t, BMES will provide one.',
  },
  {
    icon: 'building',
    title: 'A page for students',
    detail: 'Your company appears in the student gallery so attendees can research you beforehand.',
  },
] as const;

export const bringList = [
  'A tablecloth, if you have one (we’ll provide one if not)',
  'Informational pamphlets, flyers or other handouts',
  'Any recruiting information: open roles, internship programs, QR codes to apply',
  'Business cards or a way for students to connect with you',
] as const;

export const registrationSteps = [
  {
    title: 'Fill out the registration form',
    detail:
      'A short Google Form with basic information about your company and representatives, plus an insurance form.',
  },
  {
    title: 'We confirm by email',
    detail: 'Our Industry Correspondents follow up with the details for the day.',
  },
  {
    title: 'Arrive at 3:30 PM and set up',
    detail: 'Your table and chairs are ready. Doors open to students at 4:30 PM.',
  },
] as const;

export const logistics = [
  {
    term: 'Date and time',
    detail: `${event.dateLong}, 4:30–7:30 PM. Company check-in starts at 3:30 PM.`,
  },
  {
    term: 'Venue',
    detail: `${event.room}, ${event.venue}, ${event.address}.`,
  },
  {
    term: 'Your table',
    detail: 'A 6 ft × 30 in table and two chairs. Bring a tablecloth if you can; we’ll provide one if not.',
  },
  {
    term: 'Cost',
    detail: 'Free. There is no fee to register or exhibit.',
  },
  {
    term: 'Anything else',
    detail: `Need more space, help carrying materials, or something we haven’t thought of? Email ${event.contact.email} and we’ll make it work.`,
  },
] as const;

export const companyChecklist = [
  'Basic company information and a point of contact',
  'Names of the representatives attending',
  'Your insurance form',
] as const;

export const companyFaq = [
  {
    q: 'Is it really free?',
    a: 'Yes. There is no registration fee and no paid tier. Every company gets a 6 ft × 30 in table and two chairs.',
  },
  {
    q: 'Who attends Industry Night?',
    a: 'Mostly UCI biomedical engineering students, along with students from related engineering and science majors. More than 200 students came in 2026.',
  },
  {
    q: 'Do we need to bring a tablecloth?',
    a: 'We recommend it, since it helps your table stand out. If that’s not possible, BMES will provide one.',
  },
  {
    q: 'What should we bring?',
    a: 'Informational pamphlets or other handouts, and any recruiting information you’d like students to leave with. Students come ready to talk about internships and full-time roles.',
  },
  {
    q: 'What is the insurance form?',
    a: `It’s part of the registration form, which explains what we need. If you have questions about it, email ${event.contact.email}.`,
  },
  {
    q: 'Can we register late or change our plans?',
    a: `Email ${event.contact.email} and we’ll do our best to accommodate you.`,
  },
] as const;

export const studentTips = [
  {
    phase: 'Before',
    items: [
      'Browse the company gallery and pick the tables you want to visit first.',
      'Print copies of your résumé, tailored for medtech, pharma or biotech.',
      'Practice a 30-second introduction: your year, your major, one project, and what you’re looking for.',
    ],
  },
  {
    phase: 'During',
    items: [
      'Visit the companies you most want to talk to early in the evening.',
      'Ask about specific teams and roles, not just “are you hiring?”',
      'Take a business card or LinkedIn handle from every representative you talk to.',
    ],
  },
  {
    phase: 'After',
    items: [
      'Send a thank-you note within 24 hours that mentions what you discussed.',
      'Apply to the roles you talked about on the company’s careers site.',
      'Tell BMES which companies you’d like to see next year.',
    ],
  },
] as const;

export const homeFaq = companyFaq.slice(0, 4);
