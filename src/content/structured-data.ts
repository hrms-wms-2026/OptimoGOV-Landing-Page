import type { PageContent, Question } from './page-content.types';
import { SITE } from './site';

/** Facts about the company, repeated on every page as in the approved design. */
const ORGANISATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  legalName: 'Programus Ltd',
  url: `${SITE.origin}/`,
  logo: `${SITE.origin}/logo.png`,
  email: SITE.email,
  telephone: '+61 3 9015 4566',
  foundingDate: '2004',
  description:
    'OptimoGov is a venue booking and community engagement platform for local government, by Programus Ltd.',
  award: [
    'Event Management Solution of the Year, Corporate LiveWire Innovation & Excellence Awards 2021',
    'Most Innovative Venue & Event Management Solution, Global 100 2021',
    'Best Sport & Leisure Event Software Company, London, Corporate Vision Technology Innovator Awards 2021',
    'Winner, West London Business Awards 2023',
  ],
};

/** What search engines read on a page. Pages with a list of questions add those. */
export function structuredData(page: {
  readonly content?: PageContent;
  readonly questions?: readonly Question[];
}): readonly object[] {
  const questions =
    page.questions ??
    (page.content?.sections ?? []).flatMap((section) =>
      section.kind === 'questions' ? section.items : [],
    );
  if (!questions.length) {
    return [ORGANISATION];
  }
  return [
    ORGANISATION,
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ];
}
