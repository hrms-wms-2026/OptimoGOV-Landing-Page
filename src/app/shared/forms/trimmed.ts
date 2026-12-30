/** The same text values without spaces around them. */
export function trimmed<T extends Record<string, string>>(values: T): T {
  return Object.fromEntries(
    Object.entries(values).map(([name, value]) => [name, value.trim()]),
  ) as T;
}
