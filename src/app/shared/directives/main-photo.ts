import { Directive, computed, input } from '@angular/core';

/**
 * The large photo at the top of a page. It loads first, and phones get a smaller file.
 * Each photo needs a copy that is 760 pixels wide and ends in "-phone.webp". The build checks this.
 */
@Directive({
  selector: 'img[appMainPhoto]',
  host: {
    fetchpriority: 'high',
    sizes: '(max-width: 760px) 92vw, 1600px',
    '[attr.srcset]': 'files()',
    '[attr.src]': 'appMainPhoto()',
  },
})
export class MainPhoto {
  readonly appMainPhoto = input.required<string>();
  protected readonly files = computed(() => {
    const photo = this.appMainPhoto();
    return `${photo.replace('.webp', '-phone.webp')} 760w, ${photo} 1600w`;
  });
}
