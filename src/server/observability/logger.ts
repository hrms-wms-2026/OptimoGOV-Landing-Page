/**
 * The only details a log line may hold. None of them can carry what a visitor typed, so a new field
 * needs the same care.
 */
export interface LogDetails {
  readonly requestId?: string;
  readonly method?: string;
  /** The page or API address from our own list, never the raw URL. */
  readonly route?: string;
  readonly status?: number;
  readonly durationMs?: number;
  readonly form?: string;
  readonly outcome?: string;
  readonly providerCode?: string;
  readonly port?: number;
  readonly mail?: string;
  /** Whether a GA4 measurement id is set. */
  readonly analytics?: 'on' | 'off';
  /** Kind and place of an unexpected error. Its message is left out, because it can hold input. */
  readonly error?: { readonly name: string; readonly at: readonly string[] };
  readonly metrics?: object;
}

type Level = 'info' | 'warn' | 'error';

export type LogWriter = (line: string) => void;

/** Writes one line of JSON for each event, which any log platform can read from the output. */
export class Logger {
  private readonly common: object;
  private readonly write: LogWriter;

  constructor(
    common: { readonly environment: string; readonly release: string },
    write: LogWriter = (line) => process.stdout.write(`${line}\n`),
  ) {
    this.common = common;
    this.write = write;
  }

  info(event: string, details?: LogDetails): void {
    this.log('info', event, details);
  }

  warn(event: string, details?: LogDetails): void {
    this.log('warn', event, details);
  }

  error(event: string, details?: LogDetails): void {
    this.log('error', event, details);
  }

  private log(level: Level, event: string, details: LogDetails = {}): void {
    const time = new Date().toISOString();
    this.write(JSON.stringify({ time, level, event, ...this.common, ...details }));
  }
}

export function describeError(error: unknown): NonNullable<LogDetails['error']> {
  if (!(error instanceof Error)) {
    return { name: typeof error, at: [] };
  }
  const at = (error.stack ?? '').split('\n').filter((line) => /^\s+at /.test(line));
  return { name: error.name, at: at.slice(0, 5).map((line) => line.trim()) };
}
