import { Pipe, PipeTransform, inject } from '@angular/core';
import { Router, UrlTree } from '@angular/router';

/** Turns an address with a query or fragment into something routerLink accepts. */
@Pipe({ name: 'url' })
export class UrlPipe implements PipeTransform {
  private readonly router = inject(Router);

  transform(href: string): UrlTree {
    return this.router.parseUrl(href);
  }
}
