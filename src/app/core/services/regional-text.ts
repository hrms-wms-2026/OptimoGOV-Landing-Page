import type { RegionId } from '../../../content/regions/regions';
import { REGIONAL_WORDING, WordingRule } from '../../../content/regions/regional-wording';

type Replacement = readonly [RegExp, string];

const MONTH =
  'Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?';

/** 18 December 2026 becomes December 18, 2026. */
const NORTH_AMERICAN_DATES: readonly Replacement[] = [
  [
    new RegExp(
      `\\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)(day|sday|nesday|rsday|urday)?\\s(\\d{1,2})\\s(${MONTH})\\b`,
      'g',
    ),
    '$1$2, $4 $3',
  ],
  [new RegExp(`\\b(\\d{1,2})\\s(${MONTH})\\s(\\d{4})\\b`, 'g'), '$2 $1, $3'],
  [new RegExp(`\\b(\\d{1,2})\\s(${MONTH})\\b`, 'g'), '$2 $1'],
];

/** Addresses, file names and proper names such as "Cardinia Shire Council" stay as published. */
const PROTECTED =
  /[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\bhttps?:\/\/\S+|\b[\w-]+\.(?:html|pdf|mp4|com|gov|au|nz|uk)\b|\b(?:[A-Z][A-Za-z'\u2019.-]+\s)+(?:Council|Shire)\b|\bProgramus\b|\bOptimoGov\b|\bLearn to Swim\b/g;

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wholeWord = (text: string) => new RegExp(`\\b${escape(text)}\\b`, 'g');

function compile(rules: readonly WordingRule[]): Replacement[] {
  return rules.flatMap(([from, to]): Replacement[] => {
    const exact: Replacement = [wholeWord(from), to];
    const upper = capitalise(from);
    return upper === from ? [exact] : [exact, [wholeWord(upper), capitalise(to)]];
  });
}

const cache = new Map<RegionId, readonly Replacement[]>();

function replacementsFor(region: RegionId): readonly Replacement[] {
  let list = cache.get(region);
  if (!list) {
    const dates = region === 'us' || region === 'ca' ? NORTH_AMERICAN_DATES : [];
    list = [...compile(REGIONAL_WORDING[region]), ...dates];
    cache.set(region, list);
  }
  return list;
}

/** Rewrites approved Australian wording for another region. */
export function regionalText(text: string, region: RegionId): string {
  if (region === 'au' || !/[A-Za-z]/.test(text)) {
    return text;
  }
  const kept: string[] = [];
  let result = text.replace(PROTECTED, (match) => `\uE000${kept.push(match) - 1}\uE001`);
  for (const [pattern, replacement] of replacementsFor(region)) {
    result = result.replace(pattern, replacement);
  }
  return result.replace(/\uE000(\d+)\uE001/g, (_match, index: string) => kept[Number(index)]);
}
