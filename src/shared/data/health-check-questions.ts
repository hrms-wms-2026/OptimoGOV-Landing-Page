import type { HealthCheckServiceId } from '../types/health-check.types';

export type HealthCheckCategory = 'residents' | 'paperwork' | 'systems';

export interface HealthCheckQuestion {
  readonly id: string;
  /** Asked to everyone, to councils with a venue, with two or more services, or with one service. */
  readonly when: 'always' | 'venue' | 'several' | HealthCheckServiceId;
  readonly category: HealthCheckCategory;
  readonly question: string;
  readonly why: string;
  /** Best first. They score 3, 2, 1 and 0 points. */
  readonly answers: readonly [string, string, string, string];
  readonly quickWin: { readonly title: string; readonly text: string };
  /** Shown when the best answer was given. */
  readonly strength: string;
  /** How other councils compare. Shown when the best answer was not given. */
  readonly peers?: { readonly value: string; readonly text: string; readonly source: string };
}

export interface HealthCheckBand {
  /** Lowest score in the band. */
  readonly from: number;
  readonly name: string;
  readonly title: string;
  readonly message: string;
}

/** In the order the results list them. */
export const HEALTH_CHECK_CATEGORIES: Readonly<Record<HealthCheckCategory, string>> = {
  residents: "Residents' experience",
  paperwork: 'Paperwork and approvals',
  systems: 'Systems and reporting',
};

export const HEALTH_CHECK_SERVICES: readonly {
  readonly id: HealthCheckServiceId;
  readonly name: string;
  readonly venue: boolean;
}[] = [
  { id: 'halls', name: 'Community halls and centres', venue: true },
  { id: 'rooms', name: 'Meeting rooms and library spaces', venue: true },
  { id: 'sport', name: 'Sports grounds and courts', venue: true },
  { id: 'parks', name: 'Parks and outdoor spaces', venue: true },
  { id: 'events', name: 'Events on council land', venue: false },
  { id: 'courses', name: 'Courses, classes and programs', venue: false },
  { id: 'arts', name: 'Theatres and arts venues', venue: true },
  { id: 'waste', name: 'Hard waste and other council services', venue: false },
];

export const HEALTH_CHECK_QUESTIONS: readonly HealthCheckQuestion[] = [
  {
    id: 'avail',
    when: 'venue',
    category: 'residents',
    question: 'How do people find out if a space is free?',
    why: 'Halls, rooms, grounds and other spaces you hire out.',
    answers: [
      'They see live availability online',
      'We publish a calendar or list, but it is not live',
      'They call or email and we check',
      'They visit or call during office hours',
    ],
    quickWin: {
      title: 'Show live availability online',
      text: 'People see what is free without calling, and your team takes fewer enquiries.',
    },
    strength: 'People can see live availability online.',
  },
  {
    id: 'book',
    when: 'venue',
    category: 'residents',
    question: 'How do people make a booking?',
    why: 'From the first request to a confirmed booking.',
    answers: [
      'Simple bookings are booked and confirmed online',
      'They fill in an online form and staff enter it',
      'They email us a PDF or Word form',
      'They hand in a paper form',
    ],
    quickWin: {
      title: 'Let simple bookings confirm online',
      text: 'Low-risk bookings confirm straight away, and nothing is typed in twice.',
    },
    strength: 'Simple bookings are booked and confirmed online.',
  },
  {
    id: 'docs',
    when: 'venue',
    category: 'paperwork',
    question: 'How do you collect public liability insurance and other documents?',
    why: 'Certificates of currency, permits and similar.',
    answers: [
      'Uploaded with the booking, with expiry dates tracked',
      'Uploaded online, but expiry is checked by hand',
      'Emailed in and saved to folders',
      'Paper copies',
    ],
    quickWin: {
      title: 'Collect documents with the booking',
      text: 'Insurance is uploaded once, and the system flags it before it expires.',
    },
    strength: 'Insurance is uploaded with the booking and expiry is tracked.',
  },
  {
    id: 'pay',
    when: 'always',
    category: 'residents',
    question: 'How do people pay hire fees and charges?',
    why: 'Fees, bonds and any extra charges.',
    answers: [
      'Online, when they book',
      'We send an invoice they can pay online',
      'Invoice paid by bank transfer or over the phone',
      'Cash or cheque at the counter',
    ],
    quickWin: {
      title: 'Take payment when people book',
      text: 'The full price is shown upfront and paid online, so there is nothing to chase.',
    },
    strength: 'People pay online when they book.',
  },
  {
    id: 'approve',
    when: 'always',
    category: 'paperwork',
    question: 'How do requests that need a check get approved?',
    why: 'For example functions with alcohol, large groups or late finishes.',
    answers: [
      'Rules send each request to the right person automatically',
      'In one system, but staff decide who checks it',
      'Forwarded by email between teams',
      'It depends who is in the office',
    ],
    quickWin: {
      title: 'Let your rules route requests',
      text: 'Low-risk bookings confirm on their own, and the rest go straight to the right person.',
    },
    strength: 'Your rules send requests to the right person automatically.',
  },
  {
    id: 'halls',
    when: 'halls',
    category: 'paperwork',
    question: 'How do you manage bonds, keys and access for halls?',
    why: 'Collecting and refunding bonds, and getting people in and out.',
    answers: [
      'Bonds and access codes are handled in the booking',
      'Bonds are tracked in finance and keys on a register',
      'Spreadsheets and email reminders',
      'Mostly at the counter, on paper',
    ],
    quickWin: {
      title: 'Handle bonds and access in the booking',
      text: 'Bonds are charged and released from the booking, and access details go out automatically.',
    },
    strength: 'Bonds and access are handled within each booking.',
  },
  {
    id: 'rooms',
    when: 'rooms',
    category: 'residents',
    question: 'How do people book meeting rooms and library spaces?',
    why: 'Study rooms, meeting rooms and community rooms.',
    answers: [
      'Self-service online, with fair-use limits',
      'Online request, confirmed by staff',
      'At the desk or by phone',
      'On a paper diary',
    ],
    quickWin: {
      title: 'Open rooms to self-service booking',
      text: 'Patrons book online, and fair-use limits stop a few people taking every slot.',
    },
    strength: 'Rooms are self-service online with fair-use limits.',
  },
  {
    id: 'sport',
    when: 'sport',
    category: 'paperwork',
    question: 'How do you run seasonal allocation for sports clubs?',
    why: 'Ovals, fields, courts and pavilions, each summer and winter season.',
    answers: [
      'Online, with last season rolled over for clubs to review',
      'Clubs apply online, then we allocate in a spreadsheet',
      'Applications by email, allocated in spreadsheets',
      'Paper forms',
    ],
    quickWin: {
      title: 'Run seasonal allocation online',
      text: 'Last season rolls over, clubs review it online and clashes show up early.',
    },
    strength: 'Seasonal allocation runs online with rollover.',
    peers: {
      value: '4 in 47',
      text: 'councils and sport bodies we sampled run a fully digital seasonal sports allocation round.',
      source: 'OptimoGov market research, August 2026',
    },
  },
  {
    id: 'parks',
    when: 'parks',
    category: 'residents',
    question: 'How do people book parks, picnic areas or ceremony sites?',
    why: 'Including permits for fitness trainers, filming or weddings.',
    answers: [
      'They book and pay online',
      'They send an online enquiry and staff confirm',
      'By email or phone',
      'A paper permit application',
    ],
    quickWin: {
      title: 'Let people book parks online',
      text: 'The fee is shown and paid when they book, and permits follow the same steps.',
    },
    strength: 'Parks and outdoor spaces can be booked and paid for online.',
  },
  {
    id: 'events',
    when: 'events',
    category: 'paperwork',
    question: 'How do event organisers apply, and how do other teams review it?',
    why: 'Traffic, health, parks and waste often need to check an event.',
    answers: [
      'Online application, sent to each team automatically',
      'Online form, then forwarded by email',
      'A downloadable PDF or Word form, forwarded by email',
      'A paper form',
    ],
    quickWin: {
      title: 'Move event applications online',
      text: 'Each application reaches the right teams, with fees and bonds attached.',
    },
    strength: 'Event applications are online and reach each team automatically.',
    peers: {
      value: '74%',
      text: 'of the 155 Australian councils we reviewed still take event applications on a PDF or Word form.',
      source: 'OptimoGov market research, August 2026',
    },
  },
  {
    id: 'courses',
    when: 'courses',
    category: 'residents',
    question: 'How do people enrol in courses, classes and programs?',
    why: 'Holiday programs, classes and workshops.',
    answers: [
      'Online, with live places left and a waitlist',
      'Online form, and staff manage the waitlist',
      'By phone or email',
      'In person or on paper',
    ],
    quickWin: {
      title: 'Take enrolments online',
      text: 'People see places left, pay online, and full sessions fill from the waitlist.',
    },
    strength: 'Enrolments are online with live places and a waitlist.',
  },
  {
    id: 'arts',
    when: 'arts',
    category: 'systems',
    question: 'How do you manage hire enquiries, quotes and tickets for your venues?',
    why: 'Theatres, auditoriums and arts centres.',
    answers: [
      'One system from enquiry and quote to tickets',
      'Quotes in one system, tickets in another',
      'Spreadsheets and email',
      'Mostly manual',
    ],
    quickWin: {
      title: 'Run venue hire and ticketing together',
      text: 'Quotes, contracts, production details and ticket sales sit on one record.',
    },
    strength: 'Venue hire and ticketing run in one system.',
  },
  {
    id: 'waste',
    when: 'waste',
    category: 'residents',
    question: 'How do residents book hard waste or other council services?',
    why: 'For example hard waste, street banners or bike storage.',
    answers: [
      'Online, with their entitlement checked automatically',
      'Online form, checked by staff',
      'By phone or email',
      'In person or on paper',
    ],
    quickWin: {
      title: 'Let residents book services online',
      text: 'Their address and entitlement are checked automatically, and the date is confirmed straight away.',
    },
    strength: 'Residents book council services online and entitlements are checked automatically.',
  },
  {
    id: 'teams',
    when: 'several',
    category: 'systems',
    question: 'How many systems do your teams use for bookings?',
    why: 'Across all the services you selected.',
    answers: [
      'One system for every team',
      'Two or three systems',
      'Each team has its own',
      'Mostly spreadsheets and calendars',
    ],
    quickWin: {
      title: 'Bring every team onto one calendar',
      text: 'One customer record and one set of reports across all your services.',
    },
    strength: 'Every team books from one system.',
  },
  {
    id: 'finance',
    when: 'always',
    category: 'systems',
    question: 'How do bookings reach finance and your reports?',
    why: 'Invoices, receipting and usage figures.',
    answers: [
      'Automatically, and reports take a few clicks',
      'Exported and uploaded, and reports take some work',
      'Re-keyed by hand into finance',
      'Usage and income are hard to report',
    ],
    quickWin: {
      title: 'Connect bookings to finance',
      text: 'Charges post to finance automatically, and usage and income reports are ready when you need them.',
    },
    strength: 'Bookings flow to finance and reports are quick to run.',
  },
];

/** Highest first. */
export const HEALTH_CHECK_BANDS: readonly HealthCheckBand[] = [
  {
    from: 90,
    name: 'Leading the way',
    title: 'Your residents have a great booking experience.',
    message: 'You are well ahead. The quick wins below would keep you there.',
  },
  {
    from: 70,
    name: 'Well on the way',
    title: 'Most of the basics are already online.',
    message: 'A few changes would make booking faster for residents and lighter for your team.',
  },
  {
    from: 40,
    name: 'Halfway there',
    title: 'A good base to build on.',
    message: 'Your quick wins would save your team time and make booking easier for residents.',
  },
  {
    from: 0,
    name: 'Ready to move online',
    title: 'Plenty of room for quick wins.',
    message: 'Moving the steps below online would make the biggest difference, fast.',
  },
];
