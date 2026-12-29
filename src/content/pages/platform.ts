import type { IconName } from '../icons';
import type { Figure, Link, Question, TextItem } from '../page-content.types';
import type { RegionId } from '../regions/regions';

export interface LabelGroup {
  readonly title: string;
  readonly labels: readonly string[];
}

export interface Capability {
  readonly name: string;
  readonly summary: string;
  readonly icon: IconName;
  readonly image: string;
  readonly facts: readonly Figure[];
  readonly covers: readonly TextItem[];
  /** Extra block at the end of the window: a list of names, or one of the special ones. */
  readonly extra: LabelGroup | 'payments' | 'systems' | 'building' | 'automation';
}

export const CAPABILITIES: readonly Capability[] = [
  {
    name: 'Diaries & Workflows',
    summary: 'Availability, rules, approvals and tasks in one place.',
    icon: 'diary',
    image: '/assets/images/platform/platform-cal.jpg',
    facts: [
      { value: 'Parallel + sequential', label: 'approval routes' },
      { value: 'One diary', label: 'for spaces, assets and departments' },
    ],
    covers: [
      {
        title: 'One operational calendar',
        text: 'Officers see the full occupied period across spaces, assets and departments, including set-up and internal use.',
      },
      {
        title: 'Policy-driven review',
        text: 'Each service gets its own questions, documents and approval steps, with the request and its status kept together.',
      },
      {
        title: 'Tasks, services and resources',
        text: 'Equipment, people and instructions are linked to the booking, with clear responsibility for preparation.',
      },
      {
        title: 'Controlled changes',
        text: 'Amendments are recorded and passed on to the people they affect.',
      },
      {
        title: 'Documents and history',
        text: 'Quotes, agreements, confirmations and decisions stay with the customer and booking.',
      },
      {
        title: 'Season rollover',
        text: 'Sports allocations roll over from last season, with a seasonal allocation dashboard to manage them.',
      },
    ],
    extra: {
      title: 'Built on',
      labels: [
        'Diary',
        'Booking manager',
        'Batch rollover',
        'Seasonal allocation dashboard',
        'Reporting',
      ],
    },
  },
  {
    name: 'Customer & Officer Portals',
    summary: 'Branded self-service for residents and officers.',
    icon: 'portal',
    image: '/assets/images/platform/platform-portal.jpg',
    facts: [
      { value: '78%', label: 'of North Sydney bookings made online in the first two months' },
    ],
    covers: [
      {
        title: 'The customer journey',
        text: 'The right questions and availability for each service, with a clear status: requested, pending or confirmed.',
      },
      {
        title: 'Self-service information',
        text: 'Requests, bookings, documents and payments in one place, so customers never repeat their details.',
      },
      {
        title: 'Officer control',
        text: 'Officers have the information and permissions to assess requests, coordinate services and manage exceptions.',
      },
      {
        title: 'Different users',
        text: 'Casual hirers, regular clubs and internal staff each get the journey that suits them.',
      },
      {
        title: 'Specialist portals',
        text: 'Services with their own journey get a dedicated portal, alongside casual bookings.',
      },
      { title: 'Staff sign-in', text: 'Officers sign in with Microsoft Entra ID single sign-on.' },
    ],
    extra: {
      title: 'Portals',
      labels: ['Casual bookings', 'Waste management', 'Watercraft', 'Bike storage'],
    },
  },
  {
    name: 'Customer Relationships',
    summary: 'CRM, loyalty and marketing.',
    icon: 'customers',
    image: '/assets/images/platform/platform-crm.jpg',
    facts: [{ value: 'One record', label: 'for each customer, across every service' }],
    covers: [
      {
        title: 'A connected customer history',
        text: 'Authorised teams see bookings, requests and messages without capturing the same details again.',
      },
      {
        title: 'Roles and permissions',
        text: "Access to customer and service information matches each team's agreed role.",
      },
      {
        title: 'Relevant communication',
        text: 'Contact preferences, consent, reminders and service messages follow the customer journey.',
      },
      {
        title: 'Your existing CRM',
        text: 'Where you keep a separate CRM, we agree the records and interface needed to support the service.',
      },
    ],
    extra: {
      title: 'Connects with',
      labels: ['Microsoft Dynamics 365', 'Salesforce', 'Outlook email', 'Outlook calendar'],
    },
  },
  {
    name: 'Resource Allocation',
    summary: 'Staff, equipment and services for each booking.',
    icon: 'resources',
    image: '/assets/images/platform/platform-res.jpg',
    facts: [{ value: 'Whole booking', label: 'covered, including preparation time' }],
    covers: [
      {
        title: 'Resources beyond the room',
        text: 'Equipment, instructors, supervisors and other services are captured with the booking.',
      },
      {
        title: 'Availability and suitability',
        text: 'The right person or asset, available for the full period, including preparation time.',
      },
      {
        title: 'Connected allocation',
        text: 'Resources stay linked to their booking, so changes reach the people delivering it.',
      },
      {
        title: 'Participants and instructions',
        text: 'Documents, participant needs and delivery instructions are kept with the activity.',
      },
    ],
    extra: {
      title: 'Resources you can assign',
      labels: ['Equipment', 'Instructors', 'Supervisors', 'Services'],
    },
  },
  {
    name: 'Finance & Reporting',
    summary: 'Payments, finance and reporting.',
    icon: 'payments',
    image: '/assets/images/platform/platform-fin.jpg',
    facts: [
      { value: 'PCI DSS', label: 'certified card payments' },
      { value: 'Real time', label: 'data sync with finance' },
    ],
    covers: [
      {
        title: 'A clear price',
        text: 'Customers and officers understand fees, inclusions and charges before confirmation.',
      },
      {
        title: 'Invoices and payment status',
        text: 'Quote, invoice, payment and booking reference are linked, so nothing relies on separate records.',
      },
      {
        title: 'Changes and reconciliation',
        text: 'Amendments, cancellations, extra charges and refunds are reflected in the record.',
      },
      {
        title: 'Enterprise finance and reporting',
        text: 'Financial data is shared with core systems, with reporting on activity, facility use and revenue.',
      },
    ],
    extra: 'payments',
  },
  {
    name: 'Integrations',
    summary: 'Connect the enterprise systems around you.',
    icon: 'connector',
    image: '/assets/images/platform/platform-int.jpg',
    facts: [
      { value: '~25', label: 'third-party integrations' },
      { value: 'Real time', label: 'data sync' },
    ],
    covers: [
      {
        title: 'Enterprise systems',
        text: 'Finance, ERP, payment, CRM, identity, records and reporting interfaces, agreed with your team.',
      },
      {
        title: 'Reuse across departments',
        text: 'Integration work is kept as further solutions go live.',
      },
      {
        title: 'Connected experiences',
        text: 'The available API scope supports specialist portals and external systems.',
      },
    ],
    extra: 'systems',
  },
  {
    name: 'APIs',
    summary: 'APIs and custom experiences.',
    icon: 'api',
    image: '/assets/images/platform/platform-api.jpg',
    facts: [
      { value: 'Open API', label: 'for portals and outside systems' },
      { value: '900+', label: 'APIs' },
    ],
    covers: [
      {
        title: 'Specialist portals',
        text: 'Customer and officer journeys built around the relevant service.',
      },
      {
        title: 'Custom frontends',
        text: 'External websites and applications connected to the same platform foundation.',
      },
      {
        title: 'Real-time data',
        text: 'Bookings, payments and customer records sync in real time.',
      },
    ],
    extra: 'building',
  },
  {
    name: 'Automation & AI',
    summary: 'Less admin, with your team in control.',
    icon: 'sparkle',
    image: '/assets/images/platform/platform-ai.jpg',
    facts: [{ value: 'Your team', label: 'approves every outcome' }],
    covers: [
      {
        title: 'Workflow automation',
        text: 'Triggers, approval routing, notifications and scheduled tasks support connected operations.',
      },
      {
        title: 'AI-assisted tools',
        text: 'AI-assisted setup and plain-language reporting, with your team approving the outcome.',
      },
      {
        title: 'Industry AI roadmap',
        text: 'Industry agents and further AI capabilities are in development; readiness varies by capability.',
      },
    ],
    extra: 'automation',
  },
];

export interface ConnectedSystem extends TextItem {
  readonly icon: IconName;
  readonly names: readonly string[];
}

const GATEWAYS: Record<RegionId, readonly string[]> = {
  au: ['BPOINT', 'BPAY', 'SecurePay', 'Windcave', 'Westpac PayWay', 'NAB', 'Datacom', 'Stripe'],
  uk: ['Opayo (Sage Pay)', 'Stripe', 'Worldpay'],
  us: ['Stripe', 'Worldpay'],
  ca: ['Stripe', 'Worldpay'],
};

/** The systems named on the page depend on the visitor's region. */
export function connectedSystems(region: RegionId): readonly ConnectedSystem[] {
  const australia = region === 'au';
  return [
    {
      icon: 'payments',
      title: 'Finance & ERP',
      names: australia ? ['TechnologyOne', 'Civica Authority', 'Infor Pathway'] : [],
      text: 'Receipts, invoices and refunds post to your finance system.',
    },
    {
      icon: 'payments',
      title: 'Payment gateways',
      names: GATEWAYS[region],
      text: 'Card payments are taken through your own gateway.',
    },
    {
      icon: 'customers',
      title: 'CRM & identity',
      names: ['Microsoft Dynamics 365', 'Salesforce', 'Microsoft Entra ID'],
      text: 'Customer records stay in step, and staff use single sign-on.',
    },
    {
      icon: 'diary',
      title: 'Records & middleware',
      names: australia
        ? ['HP TRIM', 'TechnologyOne ECM', 'SharePoint', 'Boomi']
        : ['SharePoint', 'Boomi'],
      text: 'Agreements and documents are filed to your records system.',
    },
    {
      icon: 'portal',
      title: 'Microsoft 365',
      names: ['Single sign-on', 'Email', 'Calendar', 'Tasks', 'Documents'],
      text: 'Sign-in, messages and diaries in the tools staff already use.',
    },
    {
      icon: 'api',
      title: 'E-signatures & access',
      names: ['DocuSign', 'Building access control'],
      text: 'Agreements are signed online, and access is set for the booking.',
    },
  ];
}

export const FEATURES: readonly LabelGroup[] = [
  {
    title: 'Booking and scheduling',
    labels: [
      'Casual and regular booking portals',
      'One operational diary for spaces, assets and teams',
      'Seasonal allocation and batch rollover',
      'Automatic conflict checks',
      'Waitlists',
      'Event registrations',
      'Courses and classes enrolment',
      'Function sheets',
    ],
  },
  {
    title: 'Customers and communication',
    labels: [
      'One record for each customer, across every service',
      'Self-service customer portal',
      'Questionnaires and custom forms for each service',
      'Email and SMS notifications',
      'Contact preferences and consent',
      'Booking pages designed to WCAG 2.1 AA',
      'Microsoft Entra ID single sign-on for staff',
    ],
  },
  {
    title: 'Money and documents',
    labels: [
      'Card payments through your own gateway, PCI DSS compliant',
      'Automated invoices and receipts',
      'Fee schedules, price records and packages',
      'Sellable items, from equipment to keys',
      'Contracts, permits and documents generated automatically',
      'Online e-signatures',
    ],
  },
  {
    title: 'Operations and insight',
    labels: [
      'Approval routes, parallel and sequential',
      'Task manager for preparation and follow-up',
      'Staff, equipment and resource allocation',
      'Reporting and dashboards across every team',
      'Data feeds to Power BI',
      'About 25 third-party integrations',
      'Open API with 900+ APIs',
      'Automation and AI-assisted setup',
    ],
  },
];

export interface Requirement {
  readonly id: string;
  readonly icon: IconName;
  readonly name: string;
  readonly summary: string;
  readonly figure: Figure;
  readonly intro: string;
  readonly points: readonly string[];
  readonly link?: Link;
}

/** The non-functional requirements that councils score in a tender. */
export const REQUIREMENTS: readonly Requirement[] = [
  {
    id: 'sec',
    icon: 'shield',
    name: 'Security',
    summary: 'Protected at every layer',
    figure: { value: 'Quarterly', label: 'independent penetration testing' },
    intro: 'Security built into how the platform is designed, run and tested.',
    points: [
      'Data encrypted in transit and at rest',
      'Access controls and permissions for every staff role',
      'Single sign-on with Microsoft Entra ID, ADFS or SAML',
      'Secure development practices',
      'Monitored operations',
      'Quarterly independent penetration testing',
    ],
    link: { label: 'Explore more Security & compliance', href: '/security.html' },
  },
  {
    id: 'data',
    icon: 'database',
    name: 'Data & privacy',
    summary: 'Your data, handled with care',
    figure: { value: 'In region', label: 'backups held with your data' },
    intro: 'Clear answers on where data lives, how it is protected and how you get it back.',
    points: [
      'Hosted on Microsoft Azure',
      'Backups held in the same region as your data',
      'Full structured data export if you ever leave',
      'Privacy and data handling agreed for each deployment',
      'Connects to your payment gateway',
      'PCI DSS compliant card payments',
    ],
    link: { label: 'Read how data is protected', href: '/security.html#s-hosting' },
  },
  {
    id: 'avail',
    icon: 'gauge',
    name: 'Availability & resilience',
    summary: 'Ready when people book',
    figure: { value: '99.9%', label: 'availability, written into the contract' },
    intro: 'Built to stay up, and to recover quickly if something goes wrong.',
    points: [
      '99.9% availability, contracted',
      '1-hour recovery time objective',
      'Documented disaster recovery plan',
      'Backup, recovery and business continuity matched to your deployment',
      '24/7 support with clear severity levels',
      'Escalation routes to the responsible team',
    ],
  },
  {
    id: 'scale',
    icon: 'layers',
    name: 'Performance & scale',
    summary: 'Grows with your council',
    figure: { value: '60+', label: 'local governments on one platform' },
    intro: 'The same platform runs small councils and large cities, and grows as you add services.',
    points: [
      'Load and performance testing',
      'Cloud hosting on Microsoft Azure',
      'Add services and departments when you are ready',
      'Every service shares the same records, payments and reporting',
      'Integrations reused as you grow',
      'Go-live paced to your team',
    ],
  },
  {
    id: 'a11y',
    icon: 'accessibility',
    name: 'Accessibility',
    summary: 'Usable by everyone',
    figure: { value: 'WCAG 2.1', label: 'AA, for customer booking pages' },
    intro: 'Residents of every ability can find, book and pay without help.',
    points: [
      'Customer booking pages designed to WCAG 2.1 AA',
      'Keyboard testing on each customer journey',
      'Screen reader testing with NVDA, JAWS and VoiceOver',
      'Accessibility conformance report available',
      'A named accessibility contact',
      "Customer portals in your council's own look and feel",
    ],
  },
  {
    id: 'api',
    icon: 'code',
    name: 'Integration',
    summary: 'Open and connected',
    figure: { value: '~25', label: 'third-party integrations, from finance to identity' },
    intro: 'Connect OptimoGov to the finance, CRM, identity and records systems you already run.',
    points: [
      'Open API for portals, websites and outside systems',
      'Real-time data sync',
      'Finance, ERP, payment, CRM, identity, records and reporting interfaces',
      'Single sign-on for staff',
      'Integration work reused as more services go live',
      'Managed, engineering-supported or client-led delivery',
    ],
    link: { label: 'Explore more Integrations', href: '/integrations.html' },
  },
  {
    id: 'maint',
    icon: 'wrench',
    name: 'Support & maintainability',
    summary: 'Simple to look after',
    figure: { value: '24/7', label: 'support, matched to your service agreement' },
    intro: 'Less to look after, and help whenever your team needs it.',
    points: [
      'One platform to maintain across every service',
      'Browser-based setup, with no desktop software to install',
      'Most new services need setup only, with little new development',
      'Upgrades follow a set process, planned with your team',
      'User guides and a knowledge bank',
      'Clear logging, severity levels and escalation',
    ],
  },
  {
    id: 'assure',
    icon: 'rosette',
    name: 'Assurance',
    summary: 'Evidence your reviewers can check',
    figure: { value: 'ISO 27001', label: 'certified, with SOC reports available' },
    intro: 'Independent certification and audit reports, shared with your reviewers.',
    points: [
      'ISO 27001 certified',
      'SOC 2 Type II report',
      'SOC 1 Type I report',
      'PCI DSS compliant',
      'Certificates and reports shared on request, under NDA where needed',
      'Evidence matched to your programme',
    ],
    link: { label: 'Request security information', href: '/contact.html?topic=security#enquire' },
  },
];

export const questions: readonly Question[] = [
  {
    question: 'What is the OptimoGov platform?',
    answer:
      'One platform for local and state government. Each service gets its own specialist experience, while customer information, workflows and integrations are shared.',
  },
  {
    question: 'Does OptimoGov integrate with our existing systems?',
    answer:
      'Yes. OptimoGov has around 25 third-party integrations, covering finance, ERP, payments, CRM, identity, records and reporting. For anything else, the open API gives your developers 900+ APIs to work with.',
  },
  {
    question: 'Can we adopt OptimoGov one department at a time?',
    answer: 'Yes. Add departments when you are ready, on the same underlying platform.',
  },
];
