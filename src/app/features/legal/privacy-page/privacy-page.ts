import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PolicyLayout } from '../policy-layout/policy-layout';

@Component({
  selector: 'app-privacy-page',
  imports: [PolicyLayout],
  template: `
    <app-policy-layout
      opening="Privacy"
      title="and data protection"
      lead="How your information is handled when you contact OptimoGov or use this website. It explains what we collect, why we collect it, how long we keep it and how to ask us to change or remove it."
      [items]="items"
      [help]="{
        title: 'Need the full policy?',
        text: 'Email us and we will send the current approved version.',
      }"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyPage {
  protected readonly items = [
    {
      title: 'Website enquiries',
      text: 'We ask only for the details we need to reply to you, and use them only to respond to your request.',
    },
    {
      title: 'Service information',
      text: 'Privacy and data-handling arrangements for each council deployment are agreed during procurement.',
    },
    {
      title: 'Policy access',
      text: 'Our full, current privacy policy is available on request.',
    },
  ];
}
