import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Question } from '../../../../content/page-content.types';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { CertificationBadges } from '../../../shared/ui/certification-badges/certification-badges';
import { CheckList } from '../../../shared/ui/check-list/check-list';
import { CtaPanel } from '../../../shared/ui/cta-panel/cta-panel';
import { Icon } from '../../../shared/ui/icon/icon';
import { PhotoBanner } from '../../../shared/ui/photo-banner/photo-banner';
import { Questions } from '../../../shared/ui/questions/questions';
import { Timescale } from '../../../shared/ui/timescale/timescale';
import { VideoModal } from '../../../shared/ui/video-modal/video-modal';

@Component({
  selector: 'app-why-page',
  imports: [
    CertificationBadges,
    CheckList,
    CtaPanel,
    Icon,
    PhotoBanner,
    Questions,
    RevealOnScroll,
    RouterLink,
    Timescale,
    VideoModal,
  ],
  templateUrl: './why-page.html',
  styleUrl: './why-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyPage {
  /** Set by the route. */
  readonly questions = input.required<readonly Question[]>();

  protected readonly strengths = [
    {
      title: 'Service knowledge',
      text: 'How each council team works is built into its workflows, from hall hire to bin collections.',
    },
    {
      title: 'One shared foundation',
      text: 'Common records and shared interfaces connect departments, so every new service reuses what is already there.',
    },
    {
      title: 'Delivery experience',
      text: 'A 100% go-live record, backed by experienced people and a repeatable method.',
    },
  ];

  protected readonly stages = [
    { title: 'Plan', text: 'Agree scope, integrations, data migration and who does what.' },
    { title: 'Prepare', text: 'Configure and test with repeatable methods and expert review.' },
    {
      title: 'Paced to your team',
      text: "Match training and go-live to your council's resources.",
    },
  ];

  protected readonly security = [
    {
      title: 'Protected data',
      text: 'Encrypted in transit and at rest, with access controls and monitored operations.',
    },
    {
      title: 'Tested regularly',
      text: 'Penetration, load and performance testing back every release.',
    },
    {
      title: 'Built to recover',
      text: 'A one hour recovery time objective, with backup and continuity plans.',
    },
  ];

  protected readonly support = [
    'Help whenever your team needs it',
    'Clear logging, severity levels and escalation',
    'User guides and a knowledge bank',
  ];
}
