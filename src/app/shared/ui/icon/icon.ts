import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { IconName, iconShapes } from '../../../../content/icons';

/** Usage: <svg appIcon="arrow-right"></svg>. Decorative, so hidden from screen readers. */
@Component({
  // An attribute on <svg> keeps the approved markup free of wrapper elements.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'svg[appIcon]',
  template: `
    @for (shape of shapes(); track $index) {
      <svg:path
        [attr.d]="shape.d"
        [attr.fill]="shape.solid ? 'currentColor' : null"
        [attr.stroke]="shape.solid ? 'none' : null"
        [attr.stroke-dasharray]="shape.dashed ? '2 2' : null"
      />
    }
  `,
  host: { class: 'icon', viewBox: '0 0 24 24', 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>({ alias: 'appIcon' });
  protected readonly shapes = computed(() => iconShapes(this.name()));
}
