import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Link, TextItem } from '../../../../content/page-content.types';
import { UrlPipe } from '../../pipes/url.pipe';
import { Icon } from '../../ui/icon/icon';

@Component({
  selector: 'app-story-facts',
  imports: [RouterLink, UrlPipe, Icon],
  templateUrl: './story-facts.html',
  styleUrl: './story-facts.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoryFacts {
  readonly facts = input.required<readonly TextItem[]>();
  readonly solutions = input.required<readonly Link[]>();
}
