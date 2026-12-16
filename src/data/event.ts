/**
 * Event-wide facts. To roll the site over to a new year, update this file
 * and the files in src/content/companies/. See CONTRIBUTING.md.
 *
 * Every value marked TODO is placeholder sample data.
 */

export const event = {
  name: 'BMES Industry Night',
  year: 2027,
  // TODO: replace with confirmed date
  dateISO: '2027-02-18',
  dateLong: 'Thursday, February 18, 2027',
  dateShort: 'Feb 18, 2027',
  // Non-breaking spaces keep "PM" attached to its time.
  startTime: '5:30\u00a0PM',
  endTime: '8:30\u00a0PM',
  /** Number of exhibitor tables in the ballroom. The floor plan draws 32 (8 × 4). */
  tableCount: 32,
  minTablePrice: 250,
  // TODO: replace with confirmed venue
  venue: 'UCI Student Center',
  room: 'Pacific Ballroom',
  address: '311 W Peltason Dr, Irvine, CA 92697',
  mapUrl: 'https://maps.google.com/?q=UCI+Student+Center+Irvine+CA',
  // TODO: replace with the real Google Form (use the "embedded" URL ending in ?embedded=true)
  registrationFormUrl: 'https://docs.google.com/forms/d/e/EXAMPLE_FORM_ID/viewform',
  registrationEmbedUrl: 'https://docs.google.com/forms/d/e/EXAMPLE_FORM_ID/viewform?embedded=true',
  // TODO: replace with the real packet PDF placed in /public
  sponsorshipPacketUrl: '/bmes-industry-night-2027-sponsorship-packet.pdf',
  contact: {
    // TODO: replace with the current Industry Chair
    name: 'Priya Natarajan',
    role: 'Industry Relations Chair, UCI BMES',
    email: 'industry@bmes-uci.example.org',
  },
  social: {
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
  },
} as const;

/** True once the real Google Form URL replaces the placeholder. */
export const formReady = !event.registrationEmbedUrl.includes('EXAMPLE_FORM_ID');

export const deadlines = [
  // TODO: replace with confirmed dates
  { label: 'Early registration closes', date: 'Jan 15, 2027', note: '10% off any tier' },
  {
    label: 'Registration closes',
    date: 'Jan 29, 2027',
    note: `Or when all ${event.tableCount} tables are booked`,
  },
  {
    label: 'Logo, positions and reps due',
    date: 'Feb 5, 2027',
    note: 'So students can research you',
  },
  { label: 'Event day', date: 'Feb 18, 2027', note: 'Load-in from 4:30 PM' },
] as const;

/** Home-page stats. TODO: replace with BMES's real numbers. */
export const stats = [
  { value: '350+', label: 'students attended in 2026' },
  { value: '32', label: 'companies exhibited in 2026' },
  { value: '11', label: 'majors represented among attendees' },
  { value: '68%', label: 'of attendees are juniors or seniors' },
] as const;

export const schedule = [
  {
    time: '4:30 PM',
    title: 'Company load-in',
    detail: 'Check in at the Pacific Ballroom east doors and set up your table.',
  },
  {
    time: '5:30 PM',
    title: 'Doors open',
    detail: 'Students arrive with résumés. Open networking at every table.',
  },
  {
    time: '6:30 PM',
    title: 'Industry panel',
    detail: 'Four recruiters and engineers on breaking into medtech, in Crystal Cove Auditorium.',
  },
  {
    time: '7:15 PM',
    title: 'Second networking round',
    detail: 'Dinner is served. The busiest hour on the floor.',
  },
  { time: '8:30 PM', title: 'Close', detail: 'Teardown, and BMES officers collect feedback.' },
] as const;

export type Tier = {
  name: 'Standard' | 'Silver' | 'Gold' | 'Platinum';
  price: number;
  blurb: string;
  features: Record<string, string | boolean>;
};

/** Benefit rows shown in the tier comparison, in display order. */
export const tierFeatureRows = [
  'Table',
  'Representatives',
  'Company page for students',
  'Résumé book',
  'Logo on event signage',
  'Industry panel seat',
  'Social media spotlight',
  'Table placement',
] as const;

// TODO: replace with BMES's confirmed tiers and pricing
export const tiers: Tier[] = [
  {
    name: 'Standard',
    price: 250,
    blurb: 'A table and a page in the student company gallery.',
    features: {
      Table: '6 ft table',
      Representatives: 'Up to 2',
      'Company page for students': true,
      'Résumé book': false,
      'Logo on event signage': false,
      'Industry panel seat': false,
      'Social media spotlight': false,
      'Table placement': 'Standard',
    },
  },
  {
    name: 'Silver',
    price: 500,
    blurb: 'Add the résumé book and more people at your table.',
    features: {
      Table: '6 ft table',
      Representatives: 'Up to 3',
      'Company page for students': true,
      'Résumé book': 'After the event',
      'Logo on event signage': false,
      'Industry panel seat': false,
      'Social media spotlight': 'Shared post',
      'Table placement': 'Standard',
    },
  },
  {
    name: 'Gold',
    price: 1000,
    blurb: 'Résumés a week early and your logo on site.',
    features: {
      Table: '8 ft table',
      Representatives: 'Up to 4',
      'Company page for students': true,
      'Résumé book': '1 week before',
      'Logo on event signage': true,
      'Industry panel seat': false,
      'Social media spotlight': 'Dedicated post',
      'Table placement': 'Near entrance',
    },
  },
  {
    name: 'Platinum',
    price: 2000,
    blurb: 'Headline the night, with a seat on the industry panel.',
    features: {
      Table: 'Double table',
      Representatives: 'Up to 6',
      'Company page for students': true,
      'Résumé book': '2 weeks before',
      'Logo on event signage': 'Featured',
      'Industry panel seat': true,
      'Social media spotlight': 'Dedicated post + story',
      'Table placement': 'First choice',
    },
  },
];

export const registrationSteps = [
  {
    title: 'Fill out the registration form',
    detail: 'Choose a tier and tell us who your point of contact is. It takes about five minutes.',
  },
  {
    title: 'Pay your invoice',
    detail:
      'We email an invoice from UCI within three business days. We accept check, card or a UCI vendor transfer.',
  },
  {
    title: 'Send your company details',
    detail:
      'Send us your logo, a short description, open positions and representative names. These go on your company page for students.',
  },
  {
    title: 'Get your table assignment',
    detail:
      'A week before the event, we confirm your table number, parking passes and load-in time.',
  },
] as const;

export const logistics = [
  {
    term: 'Date and time',
    detail: 'Thursday, February 18, 2027, 5:30–8:30\u00a0PM. Load-in starts at 4:30\u00a0PM.',
  },
  {
    term: 'Venue',
    detail: 'Pacific Ballroom, UCI Student Center, 311 W Peltason Dr, Irvine, CA 92697.',
  },
  {
    term: 'Parking',
    detail:
      'We mail you complimentary passes for the Student Center Parking Structure, one per representative, a week before the event.',
  },
  {
    term: 'Load-in',
    detail:
      'Use the east loading dock off Pereira Dr. Carts are available, and officers will help carry displays to your table.',
  },
  {
    term: 'Provided at your table',
    detail:
      'A 6 or 8 ft table with a navy linen, two chairs, a power strip, and guest Wi-Fi. Dinner is provided for representatives.',
  },
  {
    term: 'Dress code',
    detail: 'Business casual. Students are asked to wear business professional.',
  },
  {
    term: 'Accessibility',
    detail:
      'The ballroom and loading dock are step-free, with elevators from the parking structure. Tell us about any other needs on the form.',
  },
] as const;

export const companyChecklist = [
  'Logo (SVG or PNG on a transparent background)',
  'A 2–3 sentence company description',
  'Open and upcoming positions, with links to apply',
  'Names, titles and LinkedIn profiles of your representatives',
  'Majors you are recruiting from',
  'Dietary needs for dinner',
] as const;

export const companyFaq = [
  {
    q: 'Who attends Industry Night?',
    a: 'Mostly UCI biomedical engineering undergraduates, plus students from chemical, mechanical, electrical engineering, materials science and biological sciences. About two thirds are juniors or seniors, and around 40 are master’s students.',
  },
  {
    q: 'Can we register after the deadline?',
    a: 'If tables are still available, yes. Email the Industry Chair and we’ll confirm within one business day.',
  },
  {
    q: 'Can a startup or nonprofit get a discount?',
    a: 'Companies with fewer than 50 employees, and academic or nonprofit labs, get 50% off the Standard tier. Mention it on the form.',
  },
  {
    q: 'When do we get the résumé book?',
    a: 'Gold and Platinum get it before the event (one and two weeks ahead). Silver gets it within three days after. It’s a searchable PDF, sorted by graduation year and major.',
  },
  {
    q: 'We only have full-time roles. Is it still worth coming?',
    a: 'Yes. Seniors and master’s students make up about a third of attendees, and many juniors are looking at full-time roles a year out.',
  },
  {
    q: 'Can we hold interviews on site?',
    a: 'We can book a small room in the Student Center the next morning for Gold and Platinum sponsors. Ask on the form.',
  },
  {
    q: 'How do you promote our company to students?',
    a: 'Every company gets a page in the student gallery with your description, roles and representatives. Silver and above also get a social media post.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'We give a full refund up to 21 days before the event, and 50% up to 7 days before.',
  },
] as const;

export const testimonials = [
  {
    quote:
      'We left with 40 strong résumés and booked six interviews for our summer R&D program. UCI BMES students show up prepared: they’d read our page and knew which roles they wanted.',
    name: 'Danielle Okafor',
    role: 'University Recruiting Lead',
    org: 'Cardiovance Medical',
    kind: 'company',
  },
  {
    quote:
      'For the price of one table, it’s the most efficient campus event on our calendar. The officers handled parking, load-in and dinner, so we just had to talk to students.',
    name: 'Marcus Lindqvist',
    role: 'Senior Quality Engineer',
    org: 'Pacific Orthopedic Systems',
    kind: 'company',
  },
  {
    quote:
      'I used the company pages to plan which tables to visit, and walked away with my first internship offer. The recruiters remembered me because I’d done my homework.',
    name: 'Alex Tran',
    role: 'BME ’26, now at Arclight Vascular',
    org: '',
    kind: 'student',
  },
] as const;

export const studentTips = [
  {
    phase: 'Before',
    items: [
      'Browse the company gallery and pick 5–8 tables to visit first.',
      'Print 15 copies of your résumé, tailored for medtech, pharma or biotech.',
      'Practice a 30-second introduction: your year, your major, one project, and what you’re looking for.',
    ],
  },
  {
    phase: 'During',
    items: [
      'Visit the tables you most want to talk to early, before the 7:15 PM rush.',
      'Ask about specific roles from the company’s page, not just “are you hiring?”',
      'Take a business card or LinkedIn handle from every representative you talk to.',
    ],
  },
  {
    phase: 'After',
    items: [
      'Send a thank-you note within 24 hours that mentions what you discussed.',
      'Apply to the roles you talked about using the links on each company page.',
      'Fill out the BMES feedback form to help us bring back the companies you liked.',
    ],
  },
] as const;

export const homeFaq = companyFaq.slice(0, 4);
