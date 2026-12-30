import { ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';

import { SERVICE_AREAS } from '../../../../content/solutions/service-areas';
import { COUNCIL_STORIES, CouncilStory } from '../../../../content/stories/council-stories';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { TabList } from '../../../shared/directives/tab-list';
import { CheckList } from '../../../shared/ui/check-list/check-list';
import { Detail, DetailPanel } from '../../../shared/ui/detail-panel/detail-panel';
import { Icon } from '../../../shared/ui/icon/icon';

function toDetail(story: CouncilStory): Detail {
  const demo = {
    label: 'Book a demo',
    href: `/contact.html?solution=${story.solutions[0]}`,
  } as const;
  return {
    image: story.image,
    title: story.council,
    subtitle: story.place,
    figure: story.figure,
    intro: story.summary,
    items: story.results,
    related: SERVICE_AREAS.filter((area) => story.solutions.includes(area.id)).map((area) => ({
      label: area.name,
      href: area.path,
    })),
    actions: story.path ? [{ label: 'Read the full story', href: story.path }, demo] : [demo],
  };
}

@Component({
  selector: 'app-council-stories',
  imports: [CheckList, DetailPanel, Icon, RevealOnScroll, TabList],
  templateUrl: './council-stories.html',
  styleUrl: './council-stories.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CouncilStories {
  protected readonly featured = COUNCIL_STORIES.filter((story) => story.thumbnail);
  protected readonly more = COUNCIL_STORIES.filter((story) => !story.thumbnail);
  protected readonly spotlight = signal(this.featured[0]);
  protected readonly highlights = computed(() =>
    this.spotlight()
      .results.slice(0, 3)
      .map((item) => item.title),
  );

  protected readonly detail = computed(() => toDetail(this.opened()));
  private readonly opened = signal(COUNCIL_STORIES[0]);
  private readonly panel = viewChild.required(DetailPanel);

  protected show(story: CouncilStory): void {
    this.opened.set(story);
    this.panel().open();
  }
}
