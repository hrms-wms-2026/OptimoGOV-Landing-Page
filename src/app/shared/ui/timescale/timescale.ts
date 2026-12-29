import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/** How long North Sydney Council took to go live. */
@Component({
  selector: 'app-timescale',
  templateUrl: './timescale.html',
  styleUrl: './timescale.scss',
  host: { '[class.compact]': 'compact()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Timescale {
  /** One narrow column, for use beside text. */
  readonly compact = input(false, { transform: booleanAttribute });
}
