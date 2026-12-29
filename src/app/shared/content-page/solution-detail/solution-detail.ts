import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Link, TextItem } from '../../../../content/page-content.types';
import { UrlPipe } from '../../pipes/url.pipe';
import { Icon } from '../../ui/icon/icon';
import { StepList } from '../step-list/step-list';

/** What a solution covers and how it works, in one framed block. */
@Component({
  selector: 'app-solution-detail',
  imports: [RouterLink, UrlPipe, Icon, StepList],
  templateUrl: './solution-detail.html',
  styleUrl: './solution-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolutionDetail {
  readonly summary = input.required<string>();
  readonly context = input.required<string>();
  readonly points = input.required<readonly TextItem[]>();
  readonly steps = input.required<readonly TextItem[]>();
  readonly action = input.required<Link>();
}
