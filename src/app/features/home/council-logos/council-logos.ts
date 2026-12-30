import { ChangeDetectionStrategy, Component } from '@angular/core';

import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';

interface Council {
  readonly name: string;
  readonly image: string;
  readonly width: number;
  readonly height: number;
}

const COUNCILS: readonly Council[] = [
  { name: 'City of Sydney', image: 'city-of-sydney', width: 150, height: 100 },
  { name: 'City of Melbourne', image: 'city-of-melbourne', width: 150, height: 100 },
  { name: 'Northern Beaches Council', image: 'northern-beaches-council', width: 150, height: 100 },
  {
    name: 'Christchurch City Council',
    image: 'christchurch-city-council',
    width: 175,
    height: 105,
  },
  { name: 'Penrith City Council', image: 'penrith-city-council', width: 150, height: 78 },
  { name: 'City of Port Phillip', image: 'city-of-port-phillip', width: 102, height: 105 },
  { name: 'Inner West Council', image: 'inner-west-council', width: 150, height: 100 },
  { name: 'City of Stonnington', image: 'city-of-stonnington', width: 176, height: 105 },
  { name: 'Wyndham City Council', image: 'wyndham-city-council', width: 150, height: 78 },
  {
    name: 'Mildura Rural City Council',
    image: 'mildura-rural-city-council',
    width: 169,
    height: 105,
  },
];

@Component({
  selector: 'app-council-logos',
  imports: [RevealOnScroll],
  templateUrl: './council-logos.html',
  styleUrl: './council-logos.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CouncilLogos {
  protected readonly councils = COUNCILS;
}
