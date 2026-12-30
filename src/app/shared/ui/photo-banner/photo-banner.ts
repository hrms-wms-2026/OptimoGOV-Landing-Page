import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { MainPhoto } from '../../directives/main-photo';

/** Wide photo with a white bar over its lower edge. The bar holds three projected items. */
@Component({
  selector: 'app-photo-banner',
  imports: [MainPhoto],
  template: `
    <div class="photo"><img [appMainPhoto]="src()" [alt]="alt()" /></div>
    <div class="bar"><ng-content /></div>
  `,
  styleUrl: './photo-banner.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotoBanner {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();
}
