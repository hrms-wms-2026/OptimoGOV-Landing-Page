import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { COUNCIL_STORIES } from '../../../../content/stories/council-stories';
import { CtaPanel } from '../../../shared/ui/cta-panel/cta-panel';
import { HealthCheckBanner } from '../../../shared/ui/health-check-banner/health-check-banner';
import { Icon } from '../../../shared/ui/icon/icon';
import { PhotoBanner } from '../../../shared/ui/photo-banner/photo-banner';
import { VideoModal } from '../../../shared/ui/video-modal/video-modal';
import { Brochure } from '../brochure/brochure';
import { CouncilStories } from '../council-stories/council-stories';

@Component({
  selector: 'app-resources-page',
  imports: [
    Brochure,
    CouncilStories,
    CtaPanel,
    HealthCheckBanner,
    Icon,
    PhotoBanner,
    RouterLink,
    VideoModal,
  ],
  templateUrl: './resources-page.html',
  styleUrl: './resources-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResourcesPage {
  protected readonly storyCount = COUNCIL_STORIES.length;
}
