import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Question } from '../../../../content/page-content.types';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';
import { Accordion } from '../accordion/accordion';

/** "Questions, answered" section. */
@Component({
  selector: 'app-questions',
  imports: [RouterLink, RevealOnScroll, Accordion],
  templateUrl: './questions.html',
  styleUrl: './questions.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Questions {
  readonly items = input.required<readonly Question[]>();
  /** Grey band, for a page made of alternating bands. */
  readonly band = input(false, { transform: booleanAttribute });
}
