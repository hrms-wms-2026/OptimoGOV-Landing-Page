import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { CAPABILITIES, LabelGroup, connectedSystems } from '../../../../content/pages/platform';
import { RegionStore } from '../../../core/state/region.store';
import { Dialog } from '../../../shared/ui/dialog/dialog';
import { Icon } from '../../../shared/ui/icon/icon';

/** Window with the details of one capability. The arrow keys move to the next one. */
@Component({
  selector: 'app-capability-window',
  imports: [Dialog, Icon, RouterLink],
  templateUrl: './capability-window.html',
  styleUrl: './capability-window.scss',
  host: {
    '(keydown.arrowleft)': 'move(-1)',
    '(keydown.arrowright)': 'move(1)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CapabilityWindow {
  private readonly regions = inject(RegionStore);
  private readonly dialog = viewChild.required(Dialog);
  private readonly index = signal(0);

  protected readonly capability = computed(() => CAPABILITIES[this.index()]);
  protected readonly previous = computed(() => this.neighbour(-1));
  protected readonly next = computed(() => this.neighbour(1));
  protected readonly systems = computed(() => connectedSystems(this.regions.region().id));

  /** Rows of names at the end of the window. */
  protected readonly labels = computed<readonly LabelGroup[]>(() => {
    const extra = this.capability().extra;
    if (typeof extra !== 'string') {
      return [extra];
    }
    if (extra !== 'payments') {
      return [];
    }
    const [finance, gateways] = this.systems();
    return [
      { title: 'Payment gateways', labels: gateways.names },
      { title: 'Finance systems', labels: finance.names },
    ].filter((group) => group.labels.length);
  });

  protected readonly waysToBuild = [
    { title: 'Managed delivery', text: 'Our team builds and supports it for you.' },
    {
      title: 'Engineering-supported',
      text: 'Your team extends it, with our engineers alongside.',
    },
    { title: 'Client-led', text: 'Your developers build on the API directly.' },
  ];
  protected readonly availableNow = [
    'Triggers',
    'Approval routing',
    'Notifications',
    'Scheduled tasks',
    'AI-assisted setup',
    'Plain-language reporting',
  ];
  protected readonly inDevelopment = ['Industry agents', 'Further AI capabilities'];

  open(index: number): void {
    this.index.set(index);
    this.dialog().open();
  }

  protected move(step: 1 | -1): void {
    this.index.update((index) => (index + step + CAPABILITIES.length) % CAPABILITIES.length);
  }

  private neighbour(step: 1 | -1) {
    const { length } = CAPABILITIES;
    return CAPABILITIES[(this.index() + step + length) % length];
  }
}
