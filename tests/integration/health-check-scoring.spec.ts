import { describe, expect, it } from 'vitest';

import { HEALTH_CHECK_QUESTIONS } from '../../src/shared/data/health-check-questions';
import type { HealthCheckServiceId } from '../../src/shared/types/health-check.types';
import {
  type HealthCheckAnswers,
  questionsFor,
  scoreHealthCheck,
} from '../../src/shared/utils/health-check-scoring';
import golden from '../fixtures/health-check-golden.json' with { type: 'json' };

const titleOf = (id: string) => HEALTH_CHECK_QUESTIONS.find((item) => item.id === id)?.quickWin;
const strengthOf = (id: string) => HEALTH_CHECK_QUESTIONS.find((item) => item.id === id)?.strength;

/** The expected values were worked out by the scoring code of the approved page. */
describe('Health Check scoring matches the approved page', () => {
  it.each(golden)('$name', ({ services, answers, expected }) => {
    const chosen = services as HealthCheckServiceId[];
    expect(questionsFor(chosen).map(({ id }) => id)).toEqual(expected.questions);

    const result = scoreHealthCheck(chosen, answers as HealthCheckAnswers);
    expect(result?.score).toBe(expected.score);
    expect(result?.band.name).toBe(expected.band);
    const { res, pap, sys } = expected.categories;
    expect(result?.categories.map(({ score }) => score)).toEqual(
      [res, pap, sys].filter((score) => score !== null),
    );
    expect(result?.quickWins).toEqual(expected.quickWins.map(titleOf));
    expect(result?.strengths).toEqual(expected.good.map(strengthOf));
    expect(result?.peers.map(({ value }) => value)).toEqual(expected.peers);
  });
});

describe('Health Check scoring', () => {
  it('gives no result while an answer is missing', () => {
    expect(scoreHealthCheck(['courses'], { pay: 0, approve: 0, courses: 0 })).toBeNull();
    expect(scoreHealthCheck([], { pay: 0, approve: 0, finance: 0 })).toBeNull();
  });

  it('ignores answers to questions that do not apply', () => {
    const answers = { pay: 0, approve: 0, courses: 0, finance: 0 } as const;
    expect(scoreHealthCheck(['courses'], { ...answers, halls: 3, teams: 3 })?.score).toBe(100);
  });
});
