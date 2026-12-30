import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SiteLayout } from './layout/site-layout/site-layout';

@Component({
  selector: 'app-root',
  imports: [SiteLayout],
  template: '<app-site-layout />',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
