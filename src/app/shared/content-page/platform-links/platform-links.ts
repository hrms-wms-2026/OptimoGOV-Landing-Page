import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon } from '../../ui/icon/icon';

/** The four platform abilities every solution shares. */
@Component({
  selector: 'app-platform-links',
  imports: [RouterLink, Icon],
  templateUrl: './platform-links.html',
  styleUrl: './platform-links.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformLinks {
  protected readonly links = [
    { name: 'Diaries & Workflows', text: 'Availability, rules and approvals' },
    { name: 'Customer & Officer Portals', text: 'Branded self-service' },
    { name: 'Finance & Reporting', text: 'Payments, invoices and reports' },
    { name: 'Integrations', text: 'About 25 third-party integrations' },
  ];
}
