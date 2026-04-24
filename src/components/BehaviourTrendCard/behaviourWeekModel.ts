/**
 * Week-of-month models for behaviour charts (active vs rest time).
 * Yellow dashed = Bjorn’s rolling self-average; grey = same-age same-breed cohort.
 * Bar colour: red = that day is below your own average; yellow cap = “today” (TODAY_LABEL).
 */
export const TODAY_LABEL = "10";

const MIN_BAR_PX = 2;

/** Reserves the band at the top of the chart shell for the “4 hr 12 min” row. */
export const DURATION_LABEL_BAND_H = 24;
/** Pixels from the bottom of that band to the top of the tallest possible bar. */
export const DURATION_TO_MAXBAR_GAP_PX = 10;
/** The vertical space used for the bar track (tallest bar fills this, baseline at bottom of shell). */
export const PLOT_PX = 80;

const plotTopY = DURATION_LABEL_BAND_H + DURATION_TO_MAXBAR_GAP_PX;

export type BarTone = "alert" | "regular" | "highlight";

export type DayMetric = { label: string; hours: number };

export type WeekSeries = {
  days: DayMetric[];
  selfAverage: number;
  cohortAverage: number;
};

export type YRange = { lo: number; hi: number };

/**
 * Tight but padded window so 4, 4.2, 5, 4.6… use most of the bar height instead of a fixed 0–N scale.
 * Always includes all days, self, and cohort in [lo, hi] before padding.
 */
export function yRangeForSeries(s: WeekSeries, minWindowHours = 0.45): YRange {
  const all: number[] = [
    s.selfAverage,
    s.cohortAverage,
    ...s.days.map((d) => d.hours),
  ];
  let lo = Math.min(...all);
  let hi = Math.max(...all);
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) {
    return { lo: 0, hi: 1 };
  }
  if (hi < lo) {
    [lo, hi] = [hi, lo];
  }
  const rawSpan = hi - lo;
  const pad = rawSpan < 1e-6
    ? minWindowHours * 0.5
    : Math.max(rawSpan * 0.12, 0.08, minWindowHours * 0.2);
  lo -= pad;
  hi += pad;
  if (hi - lo < minWindowHours) {
    const m = (lo + hi) / 2;
    lo = m - minWindowHours / 2;
    hi = m + minWindowHours / 2;
  }
  return { lo, hi };
}

function hoursToBarHeightPx(
  hours: number,
  lo: number,
  hi: number,
  plotHeightPx: number,
): number {
  if (hi <= lo) {
    return MIN_BAR_PX;
  }
  const t = (hours - lo) / (hi - lo);
  const px = Math.round(t * plotHeightPx);
  return Math.max(MIN_BAR_PX, Math.min(plotHeightPx, px));
}

/**
 * y from top of chart shell for a horizontal rule at this hour value. Same transform as the bar top edge.
 * plotTopY + band is where the max value (hi) maps.
 */
function lineTopFromValue(
  valueHours: number,
  lo: number,
  hi: number,
  shellH: number,
  plotH: number = PLOT_PX,
  plotStart = plotTopY,
): number {
  if (hi <= lo) {
    return plotStart;
  }
  const t = (valueHours - lo) / (hi - lo);
  return Math.round(shellH - t * plotH);
}

function barsFromSeriesRanged(
  series: WeekSeries,
  lo: number,
  hi: number,
  plotHeightPx: number,
  highlightLabel: string | null = TODAY_LABEL,
): { h: number; tone: BarTone; label: string; hours: number }[] {
  const self = series.selfAverage;
  return series.days.map((d) => {
    const isHighlight =
      highlightLabel != null &&
      highlightLabel.length > 0 &&
      d.label === highlightLabel;
    const belowSelf = d.hours < self;
    let tone: BarTone;
    if (isHighlight) {
      tone = "highlight";
    } else if (belowSelf) {
      tone = "alert";
    } else {
      tone = "regular";
    }
    return {
      h: hoursToBarHeightPx(d.hours, lo, hi, plotHeightPx),
      tone,
      label: d.label,
      hours: d.hours,
    };
  });
}

/**
 * @param highlightLabel - Bar label to draw as the yellow “current” (week: `TODAY_LABEL`). Pass `null` to disable.
 */
export function buildChart(s: WeekSeries, highlightLabel: string | null = TODAY_LABEL) {
  const { lo, hi } = yRangeForSeries(s);
  const plotHeight = PLOT_PX;
  const shellH = DURATION_LABEL_BAND_H + DURATION_TO_MAXBAR_GAP_PX + plotHeight;

  const bars = barsFromSeriesRanged(s, lo, hi, plotHeight, highlightLabel);
  const yPart = toHrMinParts(s.selfAverage);
  const greyPart = toHrMinParts(s.cohortAverage);

  const yl = lineTopFromValue(s.selfAverage, lo, hi, shellH, plotHeight, plotTopY);
  const gl = lineTopFromValue(s.cohortAverage, lo, hi, shellH, plotHeight, plotTopY);

  return {
    bars,
    series: s,
    yRange: { lo, hi } as YRange,
    shellH,
    plotTopY,
    barRowHeight: plotHeight,
    yellowLineTop: yl,
    greyLineTop: gl,
    yellowHours: yPart.hours,
    yellowMinutes: yPart.minutes,
    greyLabelHours: greyPart.hours,
    greyLabelMinutes: greyPart.minutes,
  };
}

export function toHrMinParts(totalHours: number): { hours: number; minutes: number } {
  const m = Math.round(totalHours * 60);
  return { hours: Math.floor(m / 60), minutes: m % 60 };
}

/** Hover `title` on bars: clock-style, e.g. "3hr and 54 min", not a decimal. */
export function formatHoursForTooltip(totalHours: number): string {
  const m = Math.round(totalHours * 60);
  const h = Math.floor(m / 60);
  const min = m % 60;
  if (min === 0) {
    return `${h}hr`;
  }
  return `${h}hr and ${min} min`;
}

/** Example week (made-up hours). Tweak in one place. */
export const EXAMPLE_ACTIVE_SERIES: WeekSeries = {
  selfAverage: 4.75,
  cohortAverage: 4.2,
  days: [
    { label: "4", hours: 4.0 },
    { label: "5", hours: 4.2 },
    { label: "6", hours: 4 + 37 / 60 },
    { label: "7", hours: 5.0 },
    { label: "8", hours: 4.05 },
    { label: "9", hours: 3.9 },
    { label: "10", hours: 4.15 },
  ],
};

export const EXAMPLE_REST_SERIES: WeekSeries = {
  selfAverage: 11.5,
  cohortAverage: 12.0,
  days: [
    { label: "4", hours: 10.0 },
    { label: "5", hours: 7.0 },
    { label: "6", hours: 3.0 },
    { label: "7", hours: 9.0 },
    { label: "8", hours: 9.0 },
    { label: "9", hours: 9.0 },
    { label: "10", hours: 2.0 },
  ],
};

export function buildActiveChart() {
  return buildChart(EXAMPLE_ACTIVE_SERIES, TODAY_LABEL);
}

export function buildRestChart() {
  return buildChart(EXAMPLE_REST_SERIES, TODAY_LABEL);
}

export type ChartViewModel = ReturnType<typeof buildActiveChart>;
