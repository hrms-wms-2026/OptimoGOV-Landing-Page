import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { TextItem } from '../../../../content/page-content.types';

@Component({
  selector: 'app-note-box',
  templateUrl: './note-box.html',
  styleUrl: './note-box.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteBox {
  readonly note = input.required<TextItem>();
}
