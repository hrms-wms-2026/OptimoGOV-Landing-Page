import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Why OptimoGov', href: '/why.html' }],
    opening: 'Secure by design.',
    title: 'Security & compliance',
    lead: 'Independently certified, tested regularly and built to recover fast. OptimoGov is ISO 27001 certified and PCI DSS compliant, with SOC 2 Type II and SOC 1 Type I reports available, and runs on Microsoft Azure. Everything your IT, risk and procurement teams need to sign off is ready to share.',
    actions: [
      { label: 'Request security information', href: '/contact.html?topic=security#enquire' },
      { label: 'Book a demo', href: '/contact.html' },
    ],
    image: {
      src: '/assets/images/photos/server-racks-with-network-cables-in-a-data.webp',
      alt: 'Server racks with network cables in a data centre',
    },
  },
  sections: [
    {
      kind: 'certifications',
      id: 'certifications',
      title: 'Certified and independently audited',
      intro: 'Certificates and audit reports are shared on request, under NDA where needed.',
    },
    {
      kind: 'figures',
      items: [
        { value: '99.9%', label: 'availability, contracted' },
        { value: '1 hour', label: 'recovery time objective' },
        { value: 'Quarterly', label: 'independent penetration testing' },
        { value: '24/7', label: 'support' },
      ],
    },
    {
      kind: 'tiles',
      title: 'How we protect your council',
      intro:
        'The areas councils assess in every security review, and how OptimoGov covers each one.',
      items: [
        {
          id: 's-hosting',
          icon: 'database',
          title: 'Data and privacy',
          text: 'Your data stays protected, in region and yours to take with you.',
          points: [
            'Hosted on Microsoft Azure',
            'Encrypted in transit and at rest',
            'Backups held in the same region as your data',
            'PCI DSS compliant card payments, through your payment gateway',
            'Full structured data export if you ever leave',
          ],
        },
        {
          id: 's-access',
          icon: 'lock',
          title: 'Access and identity',
          text: 'The right people see the right things, and nothing more.',
          points: [
            'Single sign-on with Microsoft Entra ID, ADFS or SAML',
            'Permissions set for every staff role',
            'Access controls on setup and administration',
            'Monitored operations',
          ],
        },
        {
          id: 's-testing',
          icon: 'shield',
          title: 'Secure development and testing',
          text: 'Security is checked before release and tested again after.',
          points: [
            'Secure development practices',
            'Quarterly independent penetration testing',
            'Load and performance testing',
            'Testing backs every release',
          ],
        },
        {
          id: 's-resilience',
          icon: 'gauge',
          title: 'Availability and recovery',
          text: 'Built to stay up when residents are booking, and to recover fast.',
          points: [
            '99.9% availability, written into the contract',
            '1-hour recovery time objective',
            'Documented disaster recovery plan',
            'Backup, recovery and business continuity matched to your deployment',
          ],
        },
        {
          id: 's-support',
          icon: 'headset',
          title: 'Support and incident response',
          text: 'A real team on hand, day and night.',
          points: [
            '24/7 support',
            'Clear logging and severity levels',
            'Escalation routes to the responsible team',
            'User guides and a knowledge bank',
          ],
        },
        {
          id: 's-a11y',
          icon: 'accessibility',
          title: 'Accessibility',
          text: 'Residents of every ability can book and pay without help.',
          points: [
            'Customer booking pages designed to WCAG 2.1 AA',
            'Keyboard and screen reader testing on each customer journey',
            'Tested with NVDA, JAWS and VoiceOver',
            'Conformance report and a named accessibility contact',
          ],
        },
      ],
    },
    {
      kind: 'steps',
      title: 'Evidence for your review',
      items: [
        {
          title: 'Request information',
          text: 'Tell us what your security, risk or procurement team needs.',
        },
        { title: 'Agree confidentiality', text: 'We put an NDA in place where it is needed.' },
        {
          title: 'Review the evidence',
          text: 'Receive certificates, audit reports and answers to your questions.',
        },
      ],
      action: {
        label: 'Request security information',
        href: '/contact.html?topic=security#enquire',
      },
    },
    {
      kind: 'questions',
      items: [
        {
          question: 'Where is our data hosted?',
          answer:
            'OptimoGov is hosted on Microsoft Azure, with backups held in the same region as your data. Hosting is confirmed with you as part of your deployment.',
        },
        {
          question: 'Can we see your SOC 2 report?',
          answer:
            'Yes. Our SOC 2 Type II and SOC 1 Type I reports, and our ISO 27001 certificate, are shared on request, under NDA where needed.',
        },
        {
          question: 'How often is the platform tested?',
          answer:
            'Independent penetration testing runs every quarter. Load and performance testing back every release.',
        },
        {
          question: 'Do you support single sign-on?',
          answer: 'Yes. Staff can sign in with Microsoft Entra ID, ADFS or SAML.',
        },
        {
          question: 'What availability do you commit to?',
          answer:
            '99.9% availability, written into the contract, with a 1-hour recovery time objective and a documented disaster recovery plan.',
        },
        {
          question: 'What happens to our data if we leave?',
          answer: 'You receive a full structured export of your data.',
        },
        {
          question: 'Is the booking portal accessible?',
          answer:
            'Customer booking pages are designed to WCAG 2.1 AA, with keyboard and screen reader testing on each journey. A conformance report is available.',
        },
      ],
    },
    {
      kind: 'related',
      title: 'More from Why OptimoGov',
      links: [
        { label: 'Why OptimoGov', href: '/why.html' },
        { label: 'Implementation', href: '/implementation.html' },
        { label: 'Support', href: '/support.html' },
      ],
    },
  ],
};
