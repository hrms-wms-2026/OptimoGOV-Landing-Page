import { Directive } from '@angular/core';

/** Lets the arrow keys, Home and End move between the tabs inside the element. */
@Directive({
  selector: '[appTabList]',
  host: { role: 'tablist', '(keydown)': 'move($event)' },
})
export class TabList {
  protected move(event: KeyboardEvent): void {
    const tabs = [
      ...(event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role=tab]'),
    ];
    const current = tabs.indexOf(event.target as HTMLElement);
    const next = {
      ArrowRight: current + 1,
      ArrowDown: current + 1,
      ArrowLeft: current - 1,
      ArrowUp: current - 1,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (current < 0 || next === undefined) {
      return;
    }
    event.preventDefault();
    const tab = tabs[(next + tabs.length) % tabs.length];
    tab.focus();
    tab.click();
  }
}
