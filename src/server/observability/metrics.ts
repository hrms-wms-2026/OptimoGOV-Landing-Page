type Labels = Readonly<Record<string, string | number>>;

interface Timing {
  count: number;
  totalMs: number;
  maxMs: number;
}

/**
 * Counts since the last report. Labels come from short fixed lists, never from a visitor.
 * Each copy of the server counts only its own requests, and the log platform adds them up.
 */
export class Metrics {
  private readonly counts = new Map<string, number>();
  private readonly timings = new Map<string, Timing>();

  count(name: string, labels: Labels): void {
    const key = toKey(name, labels);
    this.counts.set(key, (this.counts.get(key) ?? 0) + 1);
  }

  time(name: string, labels: Labels, ms: number): void {
    const key = toKey(name, labels);
    const timing = this.timings.get(key) ?? { count: 0, totalMs: 0, maxMs: 0 };
    timing.count++;
    timing.totalMs = Math.round(timing.totalMs + ms);
    timing.maxMs = Math.max(timing.maxMs, Math.round(ms));
    this.timings.set(key, timing);
  }

  /** Gives the counts and starts again from zero. */
  report(): object {
    const { rss, heapUsed } = process.memoryUsage();
    const { user, system } = process.cpuUsage();
    const report = {
      counts: Object.fromEntries(this.counts),
      timings: Object.fromEntries(this.timings),
      process: {
        uptimeSeconds: Math.round(process.uptime()),
        cpuSeconds: Math.round((user + system) / 1_000_000),
        memoryMb: Math.round(rss / 1_048_576),
        heapMb: Math.round(heapUsed / 1_048_576),
      },
    };
    this.counts.clear();
    this.timings.clear();
    return report;
  }
}

/** forms{form=demo,outcome=accepted} */
function toKey(name: string, labels: Labels): string {
  const parts = Object.entries(labels).map(([label, value]) => `${label}=${value}`);
  return `${name}{${parts.join(',')}}`;
}
