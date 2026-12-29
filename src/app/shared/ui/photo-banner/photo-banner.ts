import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Wide photo with a white bar over its lower edge. The bar holds three projected items. */
@Component({
  selector: 'app-photo-banner',
  template: `
    <div class="photo"><img [src]="src()" [alt]="alt()" fetchpriority="high" /></div>
    <div class="bar"><ng-content /></div>
  `,
  styleUrl: './photo-banner.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotoBanner {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();
}
