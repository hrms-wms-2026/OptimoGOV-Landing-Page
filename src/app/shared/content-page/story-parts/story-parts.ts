import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Icon } from '../../ui/icon/icon';

@Component({
  selector: 'app-story-parts',
  imports: [Icon],
  templateUrl: './story-parts.html',
  styleUrl: './story-parts.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoryParts {
  readonly challenge = input.required<string>();
  readonly changes = input.required<readonly string[]>();
  readonly results = input.required<readonly string[]>();
}
