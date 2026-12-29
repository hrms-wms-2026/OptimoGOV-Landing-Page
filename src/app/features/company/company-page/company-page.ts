import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { IconName } from '../../../../content/icons';
import type { TextItem } from '../../../../content/page-content.types';
import { MainPhoto } from '../../../shared/directives/main-photo';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { CheckList } from '../../../shared/ui/check-list/check-list';
import { CtaPanel } from '../../../shared/ui/cta-panel/cta-panel';
import { Icon } from '../../../shared/ui/icon/icon';
import { TeamCards } from '../team-cards/team-cards';

@Component({
  selector: 'app-company-page',
  imports: [CheckList, CtaPanel, Icon, MainPhoto, RevealOnScroll, RouterLink, TeamCards],
  templateUrl: './company-page.html',
  styleUrl: './company-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyPage {
  protected readonly figures = [
    { value: '2004', label: 'core team working together since' },
    { value: '60+', label: 'local governments use OptimoGov' },
    { value: '100%', label: 'go-live record' },
    { value: '24/7', label: 'support for every council' },
  ];

  protected readonly milestones = [
    {
      year: '2004',
      title: 'Our core team starts working together',
      text: 'The people who build OptimoGov today have worked side by side ever since.',
    },
    {
      year: '2021',
      title: 'Three industry awards',
      text: 'Recognised for event and venue management by Corporate LiveWire, Global 100 and Corporate Vision.',
    },
    {
      year: '2023',
      title: 'West London Business Awards',
      text: 'Named a winner at the West London Business Awards.',
    },
    {
      year: 'Today',
      title: '60+ local governments',
      text: '9 business areas, 26 specialist solutions, four independent certifications and every implementation live.',
    },
    {
      year: 'Next',
      title: 'North America',
      text: 'Bringing OptimoGov to councils and counties in North America.',
    },
  ];

  protected readonly values: readonly (TextItem & { icon: IconName })[] = [
    {
      icon: 'venues',
      title: 'Purpose-built for government',
      text: 'Fees, deposits, insurance, seasonal allocation and approvals are built in, not bolted on.',
    },
    {
      icon: 'target',
      title: 'One platform, not ten',
      text: 'Every service shares customers, payments, documents and reporting, so you add services without adding systems.',
    },
    {
      icon: 'tick',
      title: 'Every project goes live',
      text: 'A six-stage method, a fixed implementation price and a 100% go-live record.',
    },
    {
      icon: 'clock',
      title: 'Here around the clock',
      text: 'We support 24/7, with data centre regions in Europe, North America and Asia-Pacific.',
    },
  ];

  protected readonly offices = [
    {
      city: 'London',
      country: 'United Kingdom',
      image: 'tower-bridge-and-the-river-thames-in-london',
      alt: 'Tower Bridge and the River Thames in London',
    },
    {
      city: 'Sydney',
      country: 'Australia',
      image: 'sydney-harbour-with-the-opera-house-and-city',
      alt: 'Sydney Harbour with the Opera House and city skyline',
    },
    {
      city: 'Brisbane',
      country: 'Australia',
      image: 'the-brisbane-city-skyline-over-the-brisbane',
      alt: 'The Brisbane city skyline over the Brisbane River',
    },
    {
      city: 'Colombo',
      country: 'Sri Lanka',
      image: 'the-colombo-skyline-and-lotus-tower-at-dusk',
      alt: 'The Colombo skyline and Lotus Tower at dusk',
    },
  ];

  protected readonly awards = [
    {
      title: 'Event Management Solution of the Year',
      source: 'Corporate LiveWire Innovation & Excellence Awards 2021',
      image: 'corporate-livewire-innovation-and-excellence',
      alt: 'Corporate LiveWire Innovation and Excellence Awards 2021 badge',
    },
    {
      title: 'Most Innovative Venue & Event Management Solution',
      source: 'Global 100, 2021',
      image: 'global-100-2021-winner-badge',
      alt: 'Global 100 2021 Winner badge',
    },
    {
      title: 'Best Sport & Leisure Event Software Company, London',
      source: 'Corporate Vision Technology Innovator Awards 2021',
      image: 'corporate-vision-technology-innovator-awards',
      alt: 'Corporate Vision Technology Innovator Awards badge',
    },
    {
      title: 'Winner',
      source: 'West London Business Awards 2023',
      image: 'west-london-business-awards-2023-winner',
      alt: 'West London Business Awards 2023 Winner badge',
    },
  ];

  protected readonly invitations = [
    {
      tag: 'For partners',
      title: 'Partners and ambassadors',
      text: 'Help connect the right councils with OptimoGov.',
      points: [
        'Make introductions, with terms agreed up front',
        'Bring delivery, technology or regional expertise',
        'Our team handles proposals, delivery and support',
      ],
      action: 'Explore more Partners & ambassadors',
      path: '/partners-ambassadors.html',
      image: 'two-people-shaking-hands.jpg',
      alt: 'Two people shaking hands',
    },
    {
      tag: 'For investors',
      title: 'Investor enquiries',
      text: 'Talk to us about the next phase of international growth.',
      points: [
        'Specialist solutions on one proven platform',
        'Repeatable delivery across new regions',
        'Information shared under confidentiality',
      ],
      action: 'Explore more Investor enquiries',
      path: '/investor-enquiries.html',
      image: 'a-team-meeting-around-a-table.webp',
      alt: 'A team meeting around a table',
    },
  ];
}
