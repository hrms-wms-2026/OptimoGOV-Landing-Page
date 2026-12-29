import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CAPABILITIES } from '../../../../content/pages/platform';
import type { Question } from '../../../../content/page-content.types';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { CtaPanel } from '../../../shared/ui/cta-panel/cta-panel';
import { Icon } from '../../../shared/ui/icon/icon';
import { Questions } from '../../../shared/ui/questions/questions';
import { CapabilityCards } from '../capability-cards/capability-cards';
import { CapabilityWindow } from '../capability-window/capability-window';
import { HowItWorks } from '../how-it-works/how-it-works';
import { PlatformHero } from '../platform-hero/platform-hero';
import { Requirements } from '../requirements/requirements';

@Component({
  selector: 'app-platform-page',
  imports: [
    CapabilityCards,
    CapabilityWindow,
    CtaPanel,
    HowItWorks,
    Icon,
    PlatformHero,
    Questions,
    Requirements,
    RevealOnScroll,
    RouterLink,
  ],
  templateUrl: './platform-page.html',
  styleUrl: './platform-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformPage {
  /** Set by the route. */
  readonly questions = input.required<readonly Question[]>();

  protected readonly scenario = [
    {
      title: 'Booked online',
      text: "The group picks the hall, date and time on your council's portal, with live availability.",
      capability: 'portal',
    },
    {
      title: 'Checked and approved',
      text: 'Booking rules add the right fees and documents, then send it to the right officer for approval.',
      capability: 'diary',
    },
    {
      title: 'Paid and confirmed',
      text: 'The group pays through your own payment gateway, and the booking is confirmed.',
      capability: 'payments',
    },
    {
      title: 'Synced to your systems',
      text: 'The receipt posts to your finance system, and the customer record updates in your CRM.',
      capability: 'connector',
    },
    {
      title: 'Ready on the day',
      text: 'Set-up, equipment and staff are assigned, and the booking shows in your reports.',
      capability: 'resources',
    },
  ].map((step) => {
    const index = CAPABILITIES.findIndex((item) => item.icon === step.capability);
    return { ...step, index, name: CAPABILITIES[index].name };
  });

  protected readonly systems = [
    {
      icon: 'payments',
      name: 'Finance and payments',
      text: 'Finance, ERP and payment gateways',
    },
    { icon: 'customers', name: 'CRM and identity', text: 'Customer systems and single sign-on' },
    { icon: 'diary', name: 'Records and documents', text: 'Records management and middleware' },
    {
      icon: 'portal',
      name: 'Access control and e-signatures',
      text: 'Building access and signed agreements',
    },
  ] as const;
}
