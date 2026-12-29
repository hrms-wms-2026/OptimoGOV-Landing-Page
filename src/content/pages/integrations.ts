import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Platform', href: '/platform.html' }],
    opening: 'Connected to your systems.',
    title: 'Integrations',
    lead: 'OptimoGov connects to the finance, payment, CRM, identity and records systems your council already runs, with data in sync in real time. About 25 ready-made integrations cover the common ones, and the open API covers the rest, so bookings, payments and customer records never need keying in twice.',
    actions: [
      { label: 'Book a demo', href: '/contact.html' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-person-working-on-a-laptop-at-a-white-desk.webp',
      alt: 'A person working on a laptop at a white desk',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '~25', label: 'third-party integrations' },
        { value: '6', label: 'types of system connected' },
        { value: 'Real time', label: 'data sync' },
      ],
    },
    {
      kind: 'systems',
      title: 'Systems we connect to',
      intro: 'Common integrations, grouped by type. Ask us about the systems your council uses.',
      items: [
        {
          icon: 'finance',
          title: 'Finance and ERP',
          text: 'Bookings, invoices and receipts flow into your finance system.',
          systems: [
            'TechnologyOne',
            'Civica Authority',
            'Pathway',
            'SAP',
            'Oracle ERP',
            'CashLink',
          ],
        },
        {
          icon: 'card',
          title: 'Payments',
          text: 'Take payments through the gateway your council already uses.',
          systems: [
            'BPAY',
            'BPOINT',
            'SecurePay',
            'Stripe',
            'Windcave',
            'Westpac PayWay',
            'NAB',
            'Worldpay',
            'SagePay',
            'Datacom',
          ],
        },
        {
          icon: 'people',
          title: 'CRM',
          text: 'Customer records stay in step with your CRM.',
          systems: ['Salesforce', 'Microsoft Dynamics 365'],
        },
        {
          icon: 'lock',
          title: 'Active Directory and single sign-on',
          text: 'Staff sign in with the accounts they already have.',
          systems: ['Microsoft Entra ID', 'Azure AD', 'ADFS', 'SAML'],
        },
        {
          icon: 'document',
          title: 'Records, documents and e-signatures',
          text: 'Contracts and documents land in your records system, signed.',
          systems: [
            'HP TRIM / Content Manager',
            'SharePoint',
            'DocuSign',
            'E-Sign',
            'Boomi middleware',
          ],
        },
        {
          icon: 'windows',
          title: 'Core Microsoft',
          text: 'Work alongside the Microsoft tools your teams use every day.',
          systems: [
            'Single sign-on',
            'Outlook email and calendar',
            'Tasks',
            'Documents',
            'Power BI reporting',
          ],
        },
      ],
    },
    {
      kind: 'rows',
      title: 'Proven in council projects',
      intro: 'Integrations delivered for councils on OptimoGov.',
      items: [
        {
          title: 'Cardinia Shire Council',
          href: '/story-cardinia.html',
          text: 'BPAY, SecurePay, TechnologyOne, Azure AD single sign-on, Microsoft 365, CashLink, SharePoint',
        },
        {
          title: 'Toowoomba Regional Council',
          href: '/story-toowoomba.html',
          text: 'TechnologyOne, Pathway receipting, Power BI, Azure (Entra) single sign-on',
        },
        {
          title: 'Christchurch City Council',
          href: '/story-christchurch.html',
          text: 'SAP finance, Microsoft Azure single sign-on, payment gateway, Microsoft Outlook',
        },
        {
          title: 'Wyndham City Council',
          href: '/story-wyndham.html',
          text: 'Oracle ERP, BPOINT, BPAY, Azure ADFS single sign-on, Office 365 email, SMS',
        },
      ],
    },
    {
      kind: 'tiles',
      title: 'Delivered your way',
      intro: 'Choose how each integration is built.',
      items: [
        {
          icon: 'path',
          title: 'Managed delivery',
          text: 'Our team builds, tests and supports the integration for you.',
        },
        {
          icon: 'settings',
          title: 'Engineering-supported extensions',
          text: 'Your team and ours extend an integration together.',
        },
        {
          icon: 'link',
          title: 'Client-led development',
          text: 'Your developers build on the OptimoGov open API.',
        },
      ],
    },
    {
      kind: 'questions',
      items: [
        {
          question: 'Which systems does OptimoGov integrate with?',
          answer:
            'Finance and ERP, payment gateways, CRM, Active Directory and single sign-on, records and document management, e-signatures and core Microsoft tools. The lists above show common examples.',
        },
        {
          question: 'Is data synced in real time?',
          answer:
            'Yes. Bookings, payments and customer records pass between OptimoGov and your systems in real time.',
        },
        {
          question: 'Our system is not listed. Can you connect to it?',
          answer:
            'Most likely. Tell us what you run and we will confirm. Where there is no ready-made integration, your developers can use the OptimoGov open API.',
        },
        {
          question: 'Do integrations have to be rebuilt for each service?',
          answer: 'No. Integrations built for one service are reused as you add more services.',
        },
        {
          question: 'Who builds the integration?',
          answer:
            'You choose: managed delivery by our team, engineering-supported extensions, or client-led development using our API.',
        },
      ],
    },
    {
      kind: 'related',
      title: 'Explore more',
      links: [
        { label: 'Platform', href: '/platform.html' },
        { label: 'Security & compliance', href: '/security.html' },
        { label: 'Implementation', href: '/implementation.html' },
        { label: 'How to buy', href: '/how-to-buy.html' },
      ],
    },
  ],
};
