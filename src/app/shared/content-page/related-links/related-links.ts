import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Link } from '../../../../content/page-content.types';
import { UrlPipe } from '../../pipes/url.pipe';
import { Icon } from '../../ui/icon/icon';

@Component({
  selector: 'app-related-links',
  imports: [RouterLink, UrlPipe, Icon],
  templateUrl: './related-links.html',
  styleUrl: './related-links.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RelatedLinks {
  readonly links = input.required<readonly Link[]>();
}
