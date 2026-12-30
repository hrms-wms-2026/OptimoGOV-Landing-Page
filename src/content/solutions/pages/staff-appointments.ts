import type { PageContent } from '../../page-content.types';
import { otherAreas } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Solutions', href: '/solutions.html' }],
    opening: 'Time with your team.',
    title: 'Staff Appointments',
    lead: "Residents book time with your staff for advice and services, online, by phone or in person. Your team sets its own availability, reminders and changes go out automatically, and every appointment sits on the customer's record.",
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=appts' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/staff-appointments.webp', alt: 'Staff Appointments' },
  },
  sections: [
    {
      kind: 'detail',
      id: 'detail',
      title: 'In detail. How it works',
      summary:
        'Residents book time with your staff for advice and services, online, by phone or in person.',
      context:
        'Residents want to see a time that suits them and know who they will meet. Staff want a clear diary and fewer missed appointments.',
      points: [
        {
          title: 'Book and manage staff appointments',
          text: 'Residents choose a service, see available times and book with the right staff member or team.',
        },
        {
          title: 'Service and advisory sessions',
          text: 'Offer council services and advisory sessions by appointment, each with its own length, location and availability.',
        },
        {
          title: 'Online, by phone and in person',
          text: 'Residents book online, and staff can book on a resident’s behalf by phone or at the counter.',
        },
        {
          title: 'Reminders, changes and reporting',
          text: 'Send confirmations and reminders, let residents change or cancel, and report on demand and attendance.',
        },
      ],
      steps: [
        {
          title: 'Choose a service',
          text: 'The resident picks the service or advisory session they need.',
        },
        {
          title: 'Pick a time',
          text: 'Available times show for the right staff member, team or location.',
        },
        {
          title: 'Confirm and remind',
          text: 'A confirmation goes out, with a reminder before the appointment.',
        },
        {
          title: 'Meet and report',
          text: 'Staff see their diary, record the outcome and report on use.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=appts' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Staff Appointments in OptimoGov?',
          answer:
            'Staff Appointments is one of nine OptimoGov solutions. Residents book time with your staff for advice and services, online, by phone or in person.',
        },
        {
          question: 'How does the Staff Appointments journey work?',
          answer: 'Four steps: choose a service; pick a time; confirm and remind; meet and report.',
        },
        {
          question: 'Does Staff Appointments work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    otherAreas('appts'),
  ],
};
