import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { REQUIREMENTS } from '../../../../content/pages/platform';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { TabList } from '../../../shared/directives/tab-list';
import { UrlPipe } from '../../../shared/pipes/url.pipe';
import { CheckList } from '../../../shared/ui/check-list/check-list';
import { Icon } from '../../../shared/ui/icon/icon';

/** Answers to the non-functional requirements of a tender, one tab for each. */
@Component({
  selector: 'app-requirements',
  imports: [CheckList, Icon, RevealOnScroll, RouterLink, TabList, UrlPipe],
  templateUrl: './requirements.html',
  styleUrl: './requirements.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Requirements {
  protected readonly requirements = REQUIREMENTS;
  protected readonly current = signal(REQUIREMENTS[0].id);

  protected readonly certifications = [
    { name: 'ISO 27001', image: 'iso-27001-logo' },
    { name: 'SOC 2 Type II', image: 'soc-2-type-ii-logo' },
    { name: 'SOC 1 Type I', image: 'soc-1-type-i-logo' },
    { name: 'PCI DSS', image: 'pci-dss-logo' },
  ];
}
