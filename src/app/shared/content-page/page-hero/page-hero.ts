import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { PageHero as Hero } from '../../../../content/page-content.types';
import { UrlPipe } from '../../pipes/url.pipe';
import { Icon } from '../../ui/icon/icon';

/** Breadcrumb, heading, opening text and photo. Pages can add a label, a form or their own photos. */
@Component({
  selector: 'app-page-hero',
  imports: [RouterLink, UrlPipe, Icon],
  templateUrl: './page-hero.html',
  styleUrl: './page-hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHero {
  readonly hero = input.required<Hero>();
}
