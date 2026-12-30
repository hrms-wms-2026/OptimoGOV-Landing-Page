import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Href, SolutionSummary } from '../../../../content/page-content.types';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';
import { UrlPipe } from '../../pipes/url.pipe';
import { Icon } from '../../ui/icon/icon';

/** The solutions of a service area, each with its photo. */
@Component({
  selector: 'app-solution-list',
  imports: [DecimalPipe, RouterLink, RevealOnScroll, UrlPipe, Icon],
  templateUrl: './solution-list.html',
  styleUrl: './solution-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolutionList {
  readonly items = input.required<readonly SolutionSummary[]>();
  /** Contact page with this service area already chosen. */
  readonly demo = input.required<Href>();
}
