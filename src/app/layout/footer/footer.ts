import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FOOTER_COMPANY, FOOTER_POLICIES, FOOTER_SOLUTIONS } from '../../../content/navigation';
import { REGIONS, RegionId } from '../../../content/regions/regions';
import { ConsentService } from '../../core/services/consent.service';
import { MediaQueries } from '../../core/services/media-queries';
import { RegionService } from '../../core/services/region.service';
import { RegionStore } from '../../core/state/region.store';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly solutions = FOOTER_SOLUTIONS;
  protected readonly company = FOOTER_COMPANY;
  protected readonly policies = FOOTER_POLICIES;
  protected readonly regions = REGIONS;
  protected readonly current = inject(RegionStore).region;
  protected readonly consent = inject(ConsentService);

  private readonly service = inject(RegionService);
  private readonly media = inject(MediaQueries);
  private readonly view = inject(DOCUMENT).defaultView;

  protected choose(id: RegionId): void {
    this.service.select(id);
    this.view?.scrollTo({ top: 0, behavior: this.media.reducedMotion() ? 'auto' : 'smooth' });
  }
}
