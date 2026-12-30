import {
  DOCUMENT,
  DestroyRef,
  Injectable,
  afterNextRender,
  effect,
  inject,
  untracked,
} from '@angular/core';

import { DEFAULT_REGION, RegionId } from '../../../content/regions/regions';
import { RegionStore } from '../state/region.store';
import { BrowserStorage } from './browser-storage';
import { regionalText } from './regional-text';

const STORAGE_KEY = 'og-region';
const ATTRIBUTES = ['placeholder', 'aria-label', 'alt', 'title'];
const SKIPPED = 'script, style, noscript, textarea, code, svg, [data-keep-wording]';

interface Wording {
  /** The approved text. */
  original: string;
  /** What this service last wrote. Anything else means that Angular has changed the text. */
  shown: string;
}

/**
 * Remembers the visitor's region and rewrites the visible wording on the same page.
 *
 * It works on the finished page, not in each template, so content stays in one language and the
 * prerendered HTML is the same for everyone. It only watches the page once another region is
 * chosen, and choosing Australia again puts every original word back.
 */
@Injectable({ providedIn: 'root' })
export class RegionService {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(BrowserStorage);
  private readonly store = inject(RegionStore);
  private readonly wording = new Map<string, WeakMap<Node, Wording>>();
  private observer: MutationObserver | null = null;

  constructor() {
    // Runs after hydration, so the first HTML always matches what the server sent.
    afterNextRender(() => {
      this.store.set(this.storage.get(STORAGE_KEY) ?? '');
    });
    inject(DestroyRef).onDestroy(() => this.observer?.disconnect());
    effect(() => {
      const region = this.store.region();
      untracked(() => this.apply(region.id, region.locale));
    });
  }

  select(id: RegionId): void {
    if (this.store.set(id)) {
      this.storage.set(STORAGE_KEY, id);
    }
  }

  private apply(region: RegionId, locale: string): void {
    if (!this.document.defaultView || (region === DEFAULT_REGION.id && !this.observer)) {
      return;
    }
    const root = this.document.documentElement;
    root.lang = locale;
    this.rewrite(root, region);

    this.observer?.disconnect();
    this.observer = new MutationObserver((changes) => {
      for (const change of changes) {
        if (change.type === 'childList') {
          change.addedNodes.forEach((node) => this.rewrite(node, region));
        } else {
          this.rewriteOne(change.target, region, change.attributeName);
        }
      }
    });
    this.observer.observe(root, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRIBUTES,
    });
  }

  private rewrite(root: Node, region: RegionId): void {
    const walker = this.document.createTreeWalker(
      root,
      NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    );
    for (let node: Node | null = root; node; node = walker.nextNode()) {
      if (node.nodeType === Node.TEXT_NODE) {
        this.rewriteOne(node, region, null);
      } else if (node instanceof Element) {
        for (const attribute of ATTRIBUTES) {
          if (node.hasAttribute(attribute)) {
            this.rewriteOne(node, region, attribute);
          }
        }
      }
    }
  }

  private rewriteOne(node: Node, region: RegionId, attribute: string | null): void {
    const element = node instanceof Element ? node : node.parentElement;
    if (!element || element.closest(SKIPPED)) {
      return;
    }
    const current = attribute ? element.getAttribute(attribute) : node.nodeValue;
    if (current === null) {
      return;
    }
    const memory = this.memoryFor(attribute);
    const known = memory.get(node);
    const original = known && known.shown === current ? known.original : current;
    const shown = regionalText(original, region);
    memory.set(node, { original, shown });
    if (shown === current) {
      return;
    }
    if (attribute) {
      element.setAttribute(attribute, shown);
    } else {
      node.nodeValue = shown;
    }
  }

  private memoryFor(attribute: string | null): WeakMap<Node, Wording> {
    const key = attribute ?? 'text';
    let memory = this.wording.get(key);
    if (!memory) {
      memory = new WeakMap();
      this.wording.set(key, memory);
    }
    return memory;
  }
}
