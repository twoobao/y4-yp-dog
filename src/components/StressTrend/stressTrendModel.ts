import { colors } from "@/theme";
import { MONTH_SHORT_EN, MONTH_VIEW_FIRST_YEAR } from "@/components/BehaviourTrendCard/behaviourMonthModel";

/** X-axis: **weeks** 1…5 (legacy helper; stress detail chart uses calendar month axis). */
export const STRESS_TREND_WEEK_AXIS_COUNT = 5;
export const STRESS_TREND_WEEK_SPAN = STRESS_TREND_WEEK_AXIS_COUNT - 1;

/** User-specified pattern lengths (days). */
export const STRESS_PATTERN_GREEN_DAYS = 78;
export const STRESS_PATTERN_ORANGE_DAYS = 10;
export const STRESS_PATTERN_RED_DAYS = 22;
/** Kept for documentation; timeline uses contiguous 78+10+22 from `now`. */
export const STRESS_ORANGE_ENDED_DAYS_AGO = 9;

const MS_PER_DAY = 86_400_000;

/** Contiguous pattern length ending at `now` (green → orange → red). */
export const STRESS_PATTERN_TOTAL_DAYS =
  STRESS_PATTERN_GREEN_DAYS + STRESS_PATTERN_ORANGE_DAYS + STRESS_PATTERN_RED_DAYS;

/** Graph time origin: 1 Jan (see `STRESS_GRAPH_START_YEAR`). */
export function getStressGraphOrigin(): Date {
  return new Date(STRESS_GRAPH_START_YEAR, 0, 1, 0, 0, 0, 0);
}

/** Left edge of the stress timeline (inclusive). */
export const STRESS_GRAPH_START_YEAR = 2025;

/** Horizontal scale: ~⅓ of the prior 8px/day so the timeline is more compact. */
export const STRESS_TIMELINE_PX_PER_DAY = 8 / 3;

/** X-axis: only these months (0-based), labels Jan / Mar / Jun / Sep / Dec. */
export const STRESS_AXIS_MONTHS_SPARSE: readonly number[] = [0, 2, 5, 8, 11];

/** Scroll width (px) from graph origin through `end`. */
export function getStressTimelineContentWidthPx(end: Date): number {
  const origin = getStressGraphOrigin();
  const span = end.getTime() - origin.getTime();
  if (span <= 0) {
    return STRESS_TIMELINE_PX_PER_DAY;
  }
  const days = Math.max(1, Math.ceil(span / MS_PER_DAY));
  return days * STRESS_TIMELINE_PX_PER_DAY;
}

export type StressTrendMonthKey = {
  year: number;
  month0: number;
};

/** d/m */
export function formatStressTrendAxisDayMonth(d: Date): string {
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

export function getStressTrendWeekAxisSundayLabels(
  year: number,
  month0: number,
): readonly string[] {
  const first = new Date(year, month0, 1);
  const toFirstSunday = (7 - first.getDay()) % 7;
  first.setDate(1 + toFirstSunday);
  const out: string[] = [];
  for (let i = 0; i < STRESS_TREND_WEEK_AXIS_COUNT; i++) {
    const t = new Date(first);
    t.setDate(first.getDate() + 7 * i);
    out.push(formatStressTrendAxisDayMonth(t));
  }
  return out;
}

export type StressTrendRangeSegment = {
  start: number;
  end: number;
  fill: string;
};

/**
 * One horizontal-scroll column per calendar month (legacy; still used if re-enabled).
 */
export function getStressTrendScrollMonths(anchor: Date = new Date()): StressTrendMonthKey[] {
  const start = new Date(MONTH_VIEW_FIRST_YEAR, 0, 1);
  const end = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
  if (end.getTime() < start.getTime()) {
    return [{ year: anchor.getFullYear(), month0: anchor.getMonth() }];
  }
  const out: StressTrendMonthKey[] = [];
  const cur = new Date(start);
  while (cur.getTime() <= end.getTime()) {
    out.push({ year: cur.getFullYear(), month0: cur.getMonth() });
    cur.setMonth(cur.getMonth() + 1);
  }
  return out;
}

export type StressTimelineRow = {
  /** Normalized [0,1] along [origin, end]. */
  start: number;
  end: number;
  fill: string;
  /** Subbody label: number of days in this pattern (visible portion). */
  daysLabel: string;
  key: "green" | "orange" | "red";
};

function norm(t: number, origin: Date, end: Date): number {
  const span = end.getTime() - origin.getTime();
  if (span <= 0) {
    return 0;
  }
  return (t - origin.getTime()) / span;
}

function clipSegment(
  segStart: Date,
  segEnd: Date,
  origin: Date,
  end: Date,
): { start: number; end: number } | null {
  const lo = Math.max(segStart.getTime(), origin.getTime());
  const hi = Math.min(segEnd.getTime(), end.getTime());
  if (hi <= lo) {
    return null;
  }
  return { start: norm(lo, origin, end), end: norm(hi, origin, end) };
}

function visibleDayCount(segStart: Date, segEnd: Date, origin: Date, end: Date): number {
  const lo = Math.max(segStart.getTime(), origin.getTime());
  const hi = Math.min(segEnd.getTime(), end.getTime());
  if (hi <= lo) {
    return 0;
  }
  return Math.max(0, Math.round((hi - lo) / MS_PER_DAY));
}

/**
 * Green 78d, orange 10d, red 22d — **contiguous** backward from `now`, placed on [1 Jan 2025, `now`].
 * Segments that start before 2025 are clipped at the year start.
 */
export function getStressPatternTimeline(
  nowInput: Date = new Date(),
): { origin: Date; end: Date; totalDays: number; rows: readonly StressTimelineRow[] } {
  const end = new Date(nowInput);
  end.setHours(12, 0, 0, 0);

  const origin = getStressGraphOrigin();

  const redStart = new Date(end.getTime() - STRESS_PATTERN_RED_DAYS * MS_PER_DAY);
  const orangeEnd = new Date(redStart.getTime());
  const orangeStart = new Date(orangeEnd.getTime() - STRESS_PATTERN_ORANGE_DAYS * MS_PER_DAY);
  const greenEnd = new Date(orangeStart.getTime());
  const greenStart = new Date(greenEnd.getTime() - STRESS_PATTERN_GREEN_DAYS * MS_PER_DAY);

  const gClip = clipSegment(greenStart, greenEnd, origin, end);
  const oClip = clipSegment(orangeStart, orangeEnd, origin, end);
  const rClip = clipSegment(redStart, end, origin, end);

  const gDays = gClip ? visibleDayCount(greenStart, greenEnd, origin, end) : 0;
  const oDays = oClip ? visibleDayCount(orangeStart, orangeEnd, origin, end) : 0;
  const rDays = rClip ? visibleDayCount(redStart, end, origin, end) : 0;

  const rows: StressTimelineRow[] = [
    {
      start: gClip?.start ?? 0,
      end: gClip?.end ?? 0,
      fill: colors.safeGreen,
      daysLabel: formatStressBarDaysLabel(gDays),
      key: "green",
    },
    {
      start: oClip?.start ?? 0,
      end: oClip?.end ?? 0,
      fill: colors.mildEmergency,
      daysLabel: formatStressBarDaysLabel(oDays),
      key: "orange",
    },
    {
      start: rClip?.start ?? 0,
      end: rClip?.end ?? 0,
      fill: colors.emergencyRed,
      daysLabel: formatStressBarDaysLabel(rDays),
      key: "red",
    },
  ];

  const spanDays = Math.max(1, Math.ceil((end.getTime() - origin.getTime()) / MS_PER_DAY));

  return {
    origin,
    end,
    totalDays: spanDays,
    rows,
  };
}

export function formatStressBarDaysLabel(dayCount: number): string {
  if (dayCount <= 0) {
    return "0 days";
  }
  if (dayCount === 1) {
    return "1 day";
  }
  return `${dayCount} days`;
}

/**
 * Year read from the horizontal scroll: whose calendar year the viewport center falls in.
 * `contentCenterPx` is (scrollLeft + clientWidth/2) in the same coordinates as the chart width.
 */
export function getStressVisibleYearFromScroll(
  contentCenterPx: number,
  origin: Date,
  end: Date,
  pxPerDay: number,
): number {
  if (pxPerDay <= 0) {
    return end.getFullYear();
  }
  const dayOffset = contentCenterPx / pxPerDay;
  const ms = origin.getTime() + dayOffset * MS_PER_DAY;
  if (ms <= origin.getTime()) {
    return origin.getFullYear();
  }
  if (ms >= end.getTime()) {
    return end.getFullYear();
  }
  return new Date(ms).getFullYear();
}

function monthYearAtMs(ms: number, origin: Date, end: Date): { month0: number; year: number } {
  const tms = Math.max(origin.getTime(), Math.min(end.getTime(), ms));
  const d = new Date(tms);
  return { month0: d.getMonth(), year: d.getFullYear() };
}

/**
 * Header label from scroll: **"Jan 2025"** / **"Mar 2026"** so month and year both update
 * when the viewport center crosses a month or year boundary.
 */
export function getStressVisibleMonthYearTitleFromScroll(
  contentCenterPx: number,
  origin: Date,
  end: Date,
  pxPerDay: number,
): string {
  if (pxPerDay <= 0) {
    const d = new Date(end);
    return `${MONTH_SHORT_EN[d.getMonth()]} ${d.getFullYear()}`;
  }
  const dayOffset = contentCenterPx / pxPerDay;
  const rawMs = origin.getTime() + dayOffset * MS_PER_DAY;
  const { month0, year } = monthYearAtMs(rawMs, origin, end);
  return `${MONTH_SHORT_EN[month0] ?? "—"} ${year}`;
}

export type StressMonthAxisEntry = {
  t: number;
  label: string;
  isFirst: boolean;
  isLast: boolean;
  key: string;
};

/** Every month: Jan, Feb, … at mid-month (legacy / optional). */
export function getStressMonthAxisEntries(origin: Date, end: Date): readonly StressMonthAxisEntry[] {
  return buildMonthAxisEntries(origin, end, () => true);
}

/**
 * Jan, Mar, Jun, Sep, Dec only; tick at mid-month, aligned to the same scale as the timeline
 * (center of each month band — matches column alignment when months are read as “bars”).
 */
export function getStressSparseMonthAxisEntries(origin: Date, end: Date): readonly StressMonthAxisEntry[] {
  return buildMonthAxisEntries(
    origin,
    end,
    (m) => STRESS_AXIS_MONTHS_SPARSE.includes(m),
  );
}

function buildMonthAxisEntries(
  origin: Date,
  end: Date,
  includeMonth0: (month0: number) => boolean,
): StressMonthAxisEntry[] {
  const span = end.getTime() - origin.getTime();
  if (span <= 0) {
    return [];
  }

  const out: StressMonthAxisEntry[] = [];
  const cur = new Date(origin.getFullYear(), origin.getMonth(), 1);
  const endM = new Date(end.getFullYear(), end.getMonth(), 1);

  while (cur.getTime() <= endM.getTime()) {
    const y = cur.getFullYear();
    const m = cur.getMonth();
    if (includeMonth0(m)) {
      const mid = new Date(y, m, 15, 12, 0, 0, 0);
      let t = (mid.getTime() - origin.getTime()) / span;
      t = Math.max(0, Math.min(1, t));
      out.push({
        t,
        label: MONTH_SHORT_EN[m] ?? "—",
        isFirst: false,
        isLast: false,
        key: `${y}-${m}`,
      });
    }
    cur.setMonth(cur.getMonth() + 1);
  }
  if (out.length) {
    out[0]!.isFirst = true;
    out[out.length - 1]!.isLast = true;
  }
  return out;
}

/** @deprecated Replaced by `getStressPatternTimeline` in the day-based chart. */
export function getStressTrendRangeRows(
  _year: number,
  month0: number,
  _now: Date,
): readonly StressTrendRangeSegment[] {
  const s = 0.08 * (month0 % 4);
  return [
    { start: 1.1 + s, end: 4.2, fill: colors.safeGreen },
    { start: 2 + s * 0.5, end: 3.6, fill: colors.mildEmergency },
    { start: 1, end: 2.3 + s, fill: colors.emergencyRed },
  ];
}
