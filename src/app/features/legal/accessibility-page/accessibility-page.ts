import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PolicyLayout } from '../policy-layout/policy-layout';

@Component({
  selector: 'app-accessibility-page',
  imports: [PolicyLayout],
  template: `
    <app-policy-layout
      opening="Accessibility."
      title="Built for everyone."
      lead="We want everyone to be able to use this website and reach our team. This page explains how we design for accessibility, what we are still improving and how to tell us if something gets in your way."
      [items]="items"
      [help]="{ title: 'Need another format?', text: 'Email us and we will help.' }"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessibilityPage {
  protected readonly items = [
    {
      title: 'Website access',
      text: 'Keyboard-friendly navigation, visible focus and readable layouts.',
    },
    {
      title: 'Video and documents',
      text: 'Captions on our videos, with transcripts and accessible versions of documents on request.',
    },
    {
      title: 'Tell us about a barrier',
      text: 'If something is hard to use, or you need information in another format, let us know.',
    },
  ];
}
