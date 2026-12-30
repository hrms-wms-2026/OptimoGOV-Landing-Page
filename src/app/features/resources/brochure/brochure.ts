import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { CheckList } from '../../../shared/ui/check-list/check-list';

@Component({
  selector: 'app-brochure',
  imports: [CheckList, RevealOnScroll, RouterLink],
  templateUrl: './brochure.html',
  styleUrl: './brochure.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Brochure {}
