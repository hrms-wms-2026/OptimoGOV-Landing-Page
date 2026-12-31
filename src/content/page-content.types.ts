import type { IconName } from './icons';
import type { Page } from './page-registry';

/** An address on this site. A page that is not in the registry does not compile. */
export type Href = Page['path'] | `${Page['path']}${'?' | '#'}${string}`;

export interface Link {
  readonly label: string;
  readonly href: Href;
}

export interface TextItem {
  readonly title: string;
  readonly text: string;
}

export interface Figure {
  readonly value: string;
  readonly label: string;
}

export interface Question {
  readonly question: string;
  readonly answer: string;
}

export interface PageHero {
  readonly breadcrumbs: readonly Link[];
  /** Grey opening words of the main heading. */
  readonly opening: string;
  /** Rest of the main heading. */
  readonly title: string;
  /** Last breadcrumb, when it is not the title. */
  readonly name?: string;
  readonly lead: string;
  readonly actions?: readonly [Link, Link];
  readonly image?: { readonly src: string; readonly alt: string };
}

interface Section {
  readonly id?: string;
  readonly title?: string;
  readonly intro?: string;
}

/** One block between the hero and the closing panel. Each kind has one component. */
export type PageSection =
  | (Section & {
      readonly kind: 'figures';
      readonly items: readonly Figure[];
      readonly roomy?: true;
    })
  | (Section & {
      readonly kind: 'solutions';
      readonly note?: TextItem;
      readonly demo: Href;
      readonly items: readonly SolutionSummary[];
    })
  | (Section & {
      readonly kind: 'cards';
      readonly note?: TextItem;
      readonly items: readonly TextItem[];
      readonly columns?: 3;
    })
  | (Section & {
      readonly kind: 'steps';
      readonly items: readonly TextItem[];
      readonly action: Link;
    })
  | (Section & {
      readonly kind: 'detail';
      readonly summary: string;
      readonly context: string;
      readonly points: readonly TextItem[];
      readonly steps: readonly TextItem[];
      readonly action: Link;
    })
  | (Section & { readonly kind: 'ticks'; readonly items: readonly string[] })
  | (Section & { readonly kind: 'checklist'; readonly items: readonly string[] })
  | (Section & { readonly kind: 'tiles'; readonly items: readonly Tile[] })
  | (Section & { readonly kind: 'rows'; readonly items: readonly Row[]; readonly note?: string })
  | (Section & { readonly kind: 'systems'; readonly items: readonly SystemGroup[] })
  | (Section & { readonly kind: 'timescale' })
  | (Section & { readonly kind: 'certifications' })
  | (Section & {
      readonly kind: 'at-a-glance';
      readonly facts: readonly TextItem[];
      readonly solutions: readonly Link[];
    })
  | (Section & {
      readonly kind: 'story';
      readonly challenge: string;
      readonly changes: readonly string[];
      readonly results: readonly string[];
      readonly published: string;
    })
  | { readonly kind: 'platform' }
  | { readonly kind: 'questions'; readonly items: readonly Question[] }
  | (Section & { readonly kind: 'related'; readonly links: readonly Link[] });

export interface SolutionSummary {
  readonly id: string;
  readonly name: string;
  readonly href: Href;
  readonly text: string;
  readonly image: string;
  readonly points?: readonly string[];
  /** Belongs to another service area. Listed last, without a number. */
  readonly related?: true;
  /** Wording of the button. */
  readonly action: string;
}

export interface Tile extends TextItem {
  readonly id?: string;
  readonly icon: IconName;
  readonly points?: readonly string[];
}

export interface Row extends TextItem {
  readonly href?: Href;
  /** Dot in front of the title. */
  readonly colour?: string;
}

export interface SystemGroup extends TextItem {
  readonly icon: IconName;
  readonly systems: readonly string[];
}

export interface PageContent {
  readonly hero: PageHero;
  readonly sections: readonly PageSection[];
}
