const PERSONAL =
  /@(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|mac|aol|proton|protonmail|gmx|zoho|bigpond|optusnet|iinet|tpg|xtra|btinternet|sky|virginmedia)\./i;

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

/** True for addresses such as gmail.com, which the Health Check does not take. */
export function isPersonalEmail(value: string): boolean {
  return PERSONAL.test(value);
}
