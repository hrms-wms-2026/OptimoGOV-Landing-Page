import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { CtaPanel } from '../../../shared/ui/cta-panel/cta-panel';

@Component({
  selector: 'app-accessibility-page',
  imports: [CtaPanel, RouterLink, RouterLinkActive],
  templateUrl: './accessibility-page.html',
  styleUrl: './accessibility-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessibilityPage {}
