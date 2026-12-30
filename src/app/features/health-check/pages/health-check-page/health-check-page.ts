import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  inject,
  input,
  viewChild,
} from '@angular/core';

import type { PageHero as Hero, Question } from '../../../../../content/page-content.types';
import { FigureRow } from '../../../../shared/content-page/figure-row/figure-row';
import { IconTiles } from '../../../../shared/content-page/icon-tiles/icon-tiles';
import { PageHero } from '../../../../shared/content-page/page-hero/page-hero';
import { StepList } from '../../../../shared/content-page/step-list/step-list';
import { MainPhoto } from '../../../../shared/directives/main-photo';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { CtaPanel } from '../../../../shared/ui/cta-panel/cta-panel';
import { Icon } from '../../../../shared/ui/icon/icon';
import { Questions } from '../../../../shared/ui/questions/questions';
import { Assessment } from '../../components/assessment/assessment';
import { StartForm } from '../../components/start-form/start-form';
import { HealthCheckStore } from '../../state/health-check.store';

@Component({
  selector: 'app-health-check-page',
  imports: [
    Assessment,
    CtaPanel,
    FigureRow,
    Icon,
    IconTiles,
    MainPhoto,
    PageHero,
    Questions,
    RevealOnScroll,
    StartForm,
    StepList,
  ],
  providers: [HealthCheckStore],
  templateUrl: './health-check-page.html',
  styleUrl: './health-check-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthCheckPage {
  /** Set by the route. */
  readonly questions = input.required<readonly Question[]>();
  /** From the address. /health-check.html?council=Example&start=1 starts straight away. */
  readonly council = input<string>();
  readonly start = input<string>();

  protected readonly store = inject(HealthCheckStore);
  private readonly startForm = viewChild.required(StartForm);

  protected readonly hero: Hero = {
    breadcrumbs: [{ label: 'Resources', href: '/resources.html' }],
    name: 'Booking Health Check',
    opening: 'How easy is it',
    title: 'for your community to book with you?',
    lead: 'Answer a few questions about the services you look after. Get your score, three quick wins and a PDF report to share with your team.',
  };

  protected readonly outcomes = [
    {
      icon: 'score',
      title: 'Your score',
      text: "A score out of 100, split across residents' experience, paperwork and approvals, and systems and reporting.",
    },
    {
      icon: 'launch',
      title: 'Three quick wins',
      text: 'The changes that would make the biggest difference for your residents and your team, in order.',
    },
    {
      icon: 'document',
      title: 'A PDF report',
      text: 'Everything in a two-page report you can share with your manager or take to a planning meeting.',
    },
  ] as const;

  protected readonly research = [
    {
      value: '74%',
      label:
        'of 155 Australian councils we reviewed still take event applications on a PDF or Word form',
    },
    {
      value: '4 in 47',
      label: 'councils and sport bodies we sampled run a fully digital seasonal allocation round',
    },
    { value: '80%', label: 'of councils are on legacy systems' },
  ];

  protected readonly steps = [
    {
      title: 'Pick your services',
      text: 'Halls, rooms, sport, parks, events, courses, arts or council services.',
    },
    {
      title: 'Answer a few questions',
      text: 'Seven to fifteen, depending on what you look after. One at a time.',
    },
    {
      title: 'Get your results',
      text: 'Your score and quick wins on screen, and a PDF report to keep.',
    },
  ];

  constructor() {
    afterNextRender(() => {
      if (this.start() === '1' && this.council()) {
        this.startForm().submit();
      }
    });
  }

  protected begin(): void {
    this.startForm().submit();
  }
}
