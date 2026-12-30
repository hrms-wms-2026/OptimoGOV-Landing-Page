import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { PageContent } from '../../../content/page-content.types';
import { RevealOnScroll } from '../directives/reveal-on-scroll';
import { UrlPipe } from '../pipes/url.pipe';
import { Icon } from '../ui/icon/icon';
import { CtaPanel } from '../ui/cta-panel/cta-panel';
import { Questions } from '../ui/questions/questions';
import { Timescale } from '../ui/timescale/timescale';
import { CertificationBadges } from '../ui/certification-badges/certification-badges';
import { PageHero } from './page-hero/page-hero';
import { FigureRow } from './figure-row/figure-row';
import { NoteBox } from './note-box/note-box';
import { SolutionList } from './solution-list/solution-list';
import { NumberedCards } from './numbered-cards/numbered-cards';
import { StepList } from './step-list/step-list';
import { SolutionDetail } from './solution-detail/solution-detail';
import { TickCards } from './tick-cards/tick-cards';
import { IconTiles } from './icon-tiles/icon-tiles';
import { TextRows } from './text-rows/text-rows';
import { SystemGroups } from './system-groups/system-groups';
import { StoryFacts } from './story-facts/story-facts';
import { StoryParts } from './story-parts/story-parts';
import { PlatformLinks } from './platform-links/platform-links';
import { RelatedLinks } from './related-links/related-links';

/** The layout shared by solutions, council stories and most other pages, filled from src/content. */
@Component({
  selector: 'app-content-page',
  imports: [
    RouterLink,
    RevealOnScroll,
    UrlPipe,
    Icon,
    CtaPanel,
    Questions,
    Timescale,
    CertificationBadges,
    PageHero,
    FigureRow,
    NoteBox,
    SolutionList,
    NumberedCards,
    StepList,
    SolutionDetail,
    TickCards,
    IconTiles,
    TextRows,
    SystemGroups,
    StoryFacts,
    StoryParts,
    PlatformLinks,
    RelatedLinks,
  ],
  templateUrl: './content-page.html',
  styleUrl: './content-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentPage {
  /** Set by the route. */
  readonly content = input.required<PageContent>();
}
