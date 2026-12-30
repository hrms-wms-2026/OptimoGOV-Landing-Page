import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Ticketing, Courses & Classes', href: '/ticketing-courses-classes.html' },
    ],
    opening: 'Ticket and register attendees.',
    title: 'Courses and classes registration',
    lead: 'Specialised enrolment for programs such as yoga or catering classes. Connect participants, instructors, course requirements, facilities and sessions, with payments, waitlists and attendance on the same platform.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=tickets' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/courses-and-classes-registration.webp',
      alt: 'Courses and classes registration',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Registration needs to understand the participant, the course structure and the resources that make each class possible - not simply reserve a room.',
      items: [
        {
          title: 'The program and its sessions',
          text: 'Present the subject, dates, duration and relevant participation requirements. A one-off workshop and a multi-session program need a clear description of what the participant is joining.',
        },
        {
          title: 'Eligibility and prerequisites',
          text: 'Collect the relevant participant information, questionnaire responses and required documents. Keep prerequisite information connected to the registration before the enrolment is confirmed.',
        },
        {
          title: 'Capacity and participation',
          text: 'Connect available places with the program and sessions being booked. Participants need to know whether their place is confirmed and what to do when their requirements change.',
        },
        {
          title: 'Instructors, facilities and equipment',
          text: 'Coordinate the instructor, room or outdoor location and equipment needed for the class. Community venues, parks, library rooms and other suitable facilities may host the program.',
        },
        {
          title: 'Fees, communication and attendance',
          text: 'Connect applicable fees and payment with the enrolment and confirmation. Give instructors the relevant participant roster and record attendance and agreed changes through the program.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Define the course',
          text: 'Set the program, sessions, capacity, instructor and facility requirements.',
        },
        {
          title: 'Register the participant',
          text: 'Collect the required information and prerequisites and confirm availability and applicable fees.',
        },
        {
          title: 'Prepare the class',
          text: 'Communicate joining instructions and give instructors and facility teams the confirmed information they need.',
        },
        {
          title: 'Deliver and administer',
          text: 'Record attendance, manage agreed changes and retain the participant and program history.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=tickets' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Courses and classes registration in OptimoGov?',
          answer:
            'Courses and classes registration is part of Ticketing, Courses & Classes on OptimoGov. Specialised enrolment for programs such as yoga or catering classes. Connect participants, instructors, course requirements, facilities and sessions rather than treating registration as a generic room booking.',
        },
        {
          question: 'What does OptimoGov manage for Courses and classes registration?',
          answer:
            'Five areas: the program and its sessions; eligibility and prerequisites; capacity and participation; instructors, facilities and equipment; fees, communication and attendance.',
        },
        {
          question: 'How does the Courses and classes registration journey work?',
          answer:
            'Four steps: define the course; register the participant; prepare the class; deliver and administer.',
        },
        {
          question: 'Does Courses and classes registration work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('tickets', '/courses-classes.html'),
  ],
};
