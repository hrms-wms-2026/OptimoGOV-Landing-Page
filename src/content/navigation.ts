import type { IconName } from './icons';
import type { Page } from './page-registry';
import { SERVICE_AREAS } from './solutions/service-areas';

export interface NavLink {
  readonly label: string;
  readonly path: Page['path'];
  readonly fragment?: string;
}

export interface MenuLink extends NavLink {
  readonly description: string;
  readonly icon: IconName;
  /** Shorter or longer wording for the phone menu, where the approved design differs. */
  readonly mobileLabel?: string;
  /** The phone menu leaves out the link that repeats its heading. */
  readonly desktopOnly?: boolean;
}

export interface Menu {
  readonly id: 'platform' | 'solutions' | 'why' | 'resources' | 'company';
  readonly label: string;
  /** Where the heading leads in the phone menu. */
  readonly path: Page['path'];
  /** Page groups that mark this menu as the current one. */
  readonly groups: readonly Page['group'][];
  readonly links: readonly MenuLink[];
}

export const MENUS: readonly Menu[] = [
  {
    id: 'platform',
    label: 'Platform',
    path: '/platform.html',
    groups: ['platform'],
    links: [
      {
        label: 'Capabilities',
        description: 'Everything every service shares',
        icon: 'grid',
        path: '/platform.html',
        fragment: 'capabilities',
      },
      {
        label: 'How a booking runs',
        description: 'One booking, start to finish',
        icon: 'route',
        path: '/platform.html',
        fragment: 'scenario',
      },
      {
        label: 'Integrations',
        description: 'Finance, payments, CRM and records',
        icon: 'plug',
        path: '/integrations.html',
      },
      {
        label: 'Secure and reliable',
        description: 'Security, uptime and performance',
        icon: 'shield',
        path: '/platform.html',
        fragment: 'non-functional',
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    path: '/solutions.html',
    groups: ['solutions-catalogue'],
    links: SERVICE_AREAS.map((area) => ({
      label: area.name,
      description: area.menuTagline ?? area.tagline,
      icon: area.id,
      path: '/solutions.html',
      fragment: area.id,
    })),
  },
  {
    id: 'why',
    label: 'Why OptimoGov',
    path: '/why.html',
    groups: ['why-optimogov'],
    links: [
      {
        label: 'Why OptimoGov',
        description: 'Purpose-built for government',
        icon: 'star',
        path: '/why.html',
        desktopOnly: true,
      },
      {
        label: 'Implementation',
        description: 'Live in weeks, paced to your team',
        icon: 'chart',
        path: '/implementation.html',
      },
      {
        label: 'Security & compliance',
        description: 'Certified, tested and resilient',
        icon: 'shield',
        path: '/security.html',
      },
      {
        label: 'Support',
        description: 'Help around the clock',
        icon: 'headset',
        path: '/support.html',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    path: '/resources.html',
    groups: ['resources', 'stories', 'health-check'],
    links: [
      {
        label: 'Council stories',
        description: 'Results from councils on OptimoGov',
        icon: 'story',
        path: '/resources.html',
        fragment: 'stories',
      },
      {
        label: 'Platform overview',
        mobileLabel: 'Platform overview video',
        description: 'Video, about two minutes',
        icon: 'video',
        path: '/resources.html',
        fragment: 'video',
      },
      {
        label: 'Platform brochure',
        description: 'PDF to share with your team',
        icon: 'document',
        path: '/resources.html',
        fragment: 'brochure',
      },
      {
        label: 'How to buy',
        description: 'Routes, pricing and next steps',
        icon: 'cart',
        path: '/how-to-buy.html',
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    path: '/company.html',
    groups: ['company'],
    links: [
      {
        label: 'About us',
        description: 'Our story and leadership',
        icon: 'office',
        path: '/company.html',
        desktopOnly: true,
      },
      {
        label: 'Partners & ambassadors',
        description: 'Introduce councils or partner on delivery',
        icon: 'handshake',
        path: '/partners-ambassadors.html',
      },
      {
        label: 'Investor enquiries',
        description: 'Talk to us about international growth',
        icon: 'growth',
        path: '/investor-enquiries.html',
      },
      {
        label: 'Contact',
        description: 'Book a demo or make an enquiry',
        icon: 'chat',
        path: '/contact.html',
      },
    ],
  },
];

/** The highlighted link at the top of the Resources menu. */
export const HEALTH_CHECK_FEATURE = {
  badge: 'Free for councils',
  label: 'Booking Health Check',
  description: 'Your score, three quick wins and a PDF report in two minutes',
  path: '/health-check.html',
} as const satisfies NavLink & { badge: string; description: string };

export const FOOTER_SOLUTIONS: readonly NavLink[] = (
  [
    ['venues', 'Venues & spaces'],
    ['events', 'Events'],
    ['tickets', 'Ticketing & classes'],
    ['permits', 'Planning & permits'],
    ['schools', 'Schools'],
    ['iconic', 'Iconic venues'],
    ['waste', 'Waste'],
    ['cemetery', 'Cemeteries'],
    ['appts', 'Staff appointments'],
  ] as const
).map(([fragment, label]) => ({ label, path: '/solutions.html', fragment }));

export const FOOTER_COMPANY: readonly NavLink[] = [
  { label: 'Platform', path: '/platform.html' },
  { label: 'Integrations', path: '/integrations.html' },
  { label: 'Why OptimoGov', path: '/why.html' },
  { label: 'Resources', path: '/resources.html' },
  { label: 'How to buy', path: '/how-to-buy.html' },
  { label: 'Booking Health Check', path: '/health-check.html' },
  { label: 'About us', path: '/company.html' },
  { label: 'Partners & ambassadors', path: '/partners-ambassadors.html' },
  { label: 'Investor enquiries', path: '/investor-enquiries.html' },
  { label: 'Contact', path: '/contact.html' },
];

export const FOOTER_POLICIES: readonly NavLink[] = [
  { label: 'Privacy', path: '/privacy.html' },
  { label: 'Accessibility', path: '/accessibility.html' },
  { label: 'Trust Centre', path: '/security.html' },
];
