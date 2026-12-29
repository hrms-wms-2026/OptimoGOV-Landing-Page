import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Placeholder for the approved home page, which is built in P2.07 to P2.11. */
@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {}
