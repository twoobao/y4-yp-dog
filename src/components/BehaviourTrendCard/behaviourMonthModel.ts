import { buildChart, type WeekSeries } from "./behaviourWeekModel";

/** Pills 1…12 (Jan–Dec). */
export const MONTH_NUM_LABELS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"] as const;

export const MONTH_SHORT_EN = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/** Map month number pill `"1"`…`"12"` to a short name (e.g. `"1"` → `"Jan"`). */
export function monthNumLabelToShort(monthNumLabel: string): string {
  const i = Number.parseInt(monthNumLabel, 10) - 1;
  if (i < 0 || i > 11) {
    return monthNumLabel;
  }
  return MONTH_SHORT_EN[i];
}

/** Label text under a bar: Jan, Mar, June, Sep, Dec — `null` if this month is not on the axis. */
export function monthNumLabelToSparseAxisLabel(monthNumLabel: string): string | null {
  const m: Record<string, string> = {
    "1": "Jan",
    "3": "Mar",
    "6": "June",
    "9": "Sep",
    "12": "Dec",
  };
  return m[monthNumLabel] ?? null;
}

/** Horizontal timeline starts at this year (inclusive). */
export const MONTH_VIEW_FIRST_YEAR = 2024;

/**
 * One panel per year from `MONTH_VIEW_FIRST_YEAR` through the current calendar year (inclusive), e.g. 2024…2026.
 */
export function getDefaultMonthViewYears(anchor: Date = new Date()): number[] {
  const end = Math.max(MONTH_VIEW_FIRST_YEAR, anchor.getFullYear());
  const out: number[] = [];
  for (let y = MONTH_VIEW_FIRST_YEAR; y <= end; y += 1) {
    out.push(y);
  }
  return out;
}

/**
 * Past / complete years: 12 months. For the current calendar year: only through the current month (e.g. April 2026 → 4).
 */
export function getVisibleMonthCount(year: number, now: Date): number {
  const cy = now.getFullYear();
  if (year < cy) {
    return 12;
  }
  if (year > cy) {
    return 0;
  }
  return now.getMonth() + 1;
}

function monthHoursDemo(year: number, month0: number, base: number, spread: number): number {
  const u = (Math.sin(year * 12 + month0 * 7) + 1) / 2;
  return base + u * spread;
}

function buildActiveMonthSeriesForYear(year: number, now: Date): WeekSeries {
  const n = getVisibleMonthCount(year, now);
  const labels = MONTH_NUM_LABELS.slice(0, n) as string[];
  return {
    selfAverage: 4.4,
    cohortAverage: 3.9,
    days: labels.map((label, i) => ({
      label,
      hours: monthHoursDemo(year, i, 3.4, 1.4),
    })),
  };
}

function buildRestMonthSeriesForYear(year: number, now: Date): WeekSeries {
  const n = getVisibleMonthCount(year, now);
  const labels = MONTH_NUM_LABELS.slice(0, n) as string[];
  return {
    selfAverage: 10.0,
    cohortAverage: 10.5,
    days: labels.map((label, i) => ({
      label,
      hours: monthHoursDemo(year, i + 10, 6.0, 6.0),
    })),
  };
}

/**
 * @param now - which month in `year` gets the yellow cap (if that year is the calendar year of `now`).
 */
export function buildMonthActiveChart(year: number, now: Date) {
  const hi = year === now.getFullYear() ? String(now.getMonth() + 1) : null;
  return buildChart(buildActiveMonthSeriesForYear(year, now), hi);
}

export function buildMonthRestChart(year: number, now: Date) {
  const hi = year === now.getFullYear() ? String(now.getMonth() + 1) : null;
  return buildChart(buildRestMonthSeriesForYear(year, now), hi);
}

/**
 * Figma 551:1748 — month view header `MM.YYYY` (e.g. `03.2026`).
 * Month comes from “today” (scrolling compares the same calendar month across years); year is the column’s year.
 */
export function formatMonthViewIndicatorForYear(year: number, now: Date): string {
  const m = now.getMonth() + 1;
  const mm = String(m).padStart(2, "0");
  return `${mm}.${year}`;
}
