import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { SITE } from '../../../../../content/site';
import type { EnquiryTopic } from '../../../../../shared/types/enquiry.types';
import { MediaQueries } from '../../../../core/services/media-queries';
import { RegionStore } from '../../../../core/state/region.store';
import { MainPhoto } from '../../../../shared/directives/main-photo';
import { TabList } from '../../../../shared/directives/tab-list';
import { Icon } from '../../../../shared/ui/icon/icon';
import { DemoForm } from '../../components/demo-form/demo-form';
import { EnquiryForm } from '../../components/enquiry-form/enquiry-form';

type FormChoice = 'demo' | 'enquiry';

/** Values of ?topic= used by links across the site. */
const TOPICS: Readonly<Partial<Record<string, EnquiryTopic>>> = {
  pricing: 'Pricing quote',
  partnering: 'Partnering',
  investor: 'Investor enquiry',
  tender: 'Tender or RFP',
  security: 'Security information',
  support: 'Support for existing customers',
};

@Component({
  selector: 'app-contact-page',
  imports: [DemoForm, EnquiryForm, Icon, MainPhoto, RouterLink, TabList],
  templateUrl: './contact-page.html',
  styleUrl: './contact-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPage {
  /** From the address, such as /contact.html?topic=pricing#enquire. */
  readonly topic = input<string>();
  readonly solution = input<string>();
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  private readonly media = inject(MediaQueries);
  private readonly regions = inject(RegionStore);
  private readonly demoForm = viewChild.required(DemoForm);
  private readonly enquiryForm = viewChild.required(EnquiryForm);
  private readonly thanks = viewChild.required<ElementRef<HTMLElement>>('thanks');

  protected readonly email = SITE.email;
  protected readonly phone = computed(() => this.regions.region().phone);
  protected readonly enquiryTopic = computed(() => TOPICS[this.topic() ?? '']);
  /** What the address asks for, until the visitor picks the other form. */
  protected readonly choice = linkedSignal<FormChoice>(() =>
    this.enquiryTopic() || ['enquire', 'enquiry'].includes(this.fragment() ?? '')
      ? 'enquiry'
      : 'demo',
  );
  /** First name of the visitor whose form was accepted. */
  protected readonly sentBy = signal<string | null>(null);

  protected finish(name: string): void {
    this.sentBy.set(name);
    // The panel is drawn after this event.
    setTimeout(() => {
      const heading = this.thanks().nativeElement;
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({
        behavior: this.media.reducedMotion() ? 'auto' : 'smooth',
        block: 'center',
      });
    });
  }

  protected sendAnother(): void {
    this.sentBy.set(null);
    // The form can only take the focus once it is on screen again.
    setTimeout(() =>
      (this.choice() === 'demo' ? this.demoForm() : this.enquiryForm()).startAgain(),
    );
  }
}
