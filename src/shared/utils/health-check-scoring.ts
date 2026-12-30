import {
  HEALTH_CHECK_BANDS,
  HEALTH_CHECK_CATEGORIES,
  HEALTH_CHECK_QUESTIONS,
  HEALTH_CHECK_SERVICES,
  type HealthCheckBand,
  type HealthCheckCategory,
  type HealthCheckQuestion,
} from '../data/health-check-questions';
import type { AnswerIndex, HealthCheckServiceId } from '../types/health-check.types';

const BEST = 3;

export type HealthCheckAnswers = Readonly<Record<string, AnswerIndex>>;

export interface HealthCheckResult {
  /** Out of 100. */
  readonly score: number;
  readonly band: HealthCheckBand;
  /** Only the categories that had a question. */
  readonly categories: readonly {
    readonly id: HealthCheckCategory;
    readonly name: string;
    readonly score: number;
  }[];
  readonly answers: readonly {
    readonly question: HealthCheckQuestion;
    readonly answer: string;
    readonly points: number;
  }[];
  /** The three lowest answers, lowest first. */
  readonly quickWins: readonly HealthCheckQuestion['quickWin'][];
  readonly strengths: readonly string[];
  readonly peers: readonly NonNullable<HealthCheckQuestion['peers']>[];
}

/** The questions for the chosen services, in the order they are asked. */
export function questionsFor(
  services: readonly HealthCheckServiceId[],
): readonly HealthCheckQuestion[] {
  const hasVenue = HEALTH_CHECK_SERVICES.some((item) => item.venue && services.includes(item.id));
  return HEALTH_CHECK_QUESTIONS.filter(({ when }) => {
    switch (when) {
      case 'always':
        return true;
      case 'venue':
        return hasVenue;
      case 'several':
        return services.length >= 2;
      default:
        return services.includes(when);
    }
  });
}

/** @returns null while a question for these services has no answer */
export function scoreHealthCheck(
  services: readonly HealthCheckServiceId[],
  given: HealthCheckAnswers,
): HealthCheckResult | null {
  const questions = questionsFor(services);
  if (!services.length || questions.some(({ id }) => given[id] === undefined)) {
    return null;
  }
  const answers = questions.map((question) => ({
    question,
    answer: question.answers[given[question.id]],
    points: BEST - given[question.id],
  }));
  const score = percentage(answers);
  const below = answers.filter(({ points }) => points < BEST);

  return {
    score,
    band: HEALTH_CHECK_BANDS.find(({ from }) => score >= from) ?? HEALTH_CHECK_BANDS[0],
    categories: Object.entries(HEALTH_CHECK_CATEGORIES).flatMap(([id, name]) => {
      const own = answers.filter(({ question }) => question.category === id);
      return own.length ? [{ id: id as HealthCheckCategory, name, score: percentage(own) }] : [];
    }),
    answers,
    quickWins: [...below]
      .sort((a, b) => a.points - b.points)
      .slice(0, 3)
      .map(({ question }) => question.quickWin),
    strengths: answers
      .filter(({ points }) => points === BEST)
      .map(({ question }) => question.strength),
    peers: below.flatMap(({ question }) => question.peers ?? []),
  };
}

function percentage(answers: readonly { readonly points: number }[]): number {
  const total = answers.reduce((sum, { points }) => sum + points, 0);
  return Math.round((total / (answers.length * BEST)) * 100);
}
