import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import { CARD_W } from "@/components/BehaviourTrendCard/BehaviourTrendCard.styles";
import { STRESS_TREND_WEEK_AXIS_COUNT, STRESS_TREND_WEEK_SPAN } from "./stressTrendModel";

/** Figma — vertical gap: date block → chart (upper purple) / chart block → legend (lower purple). */
export const STRESS_TREND_GAP_DATE_TO_CHART = 16;
export const STRESS_TREND_GAP_CHART_TO_LEGEND = 20;

/** Figma 552:2211 — bar height and row gap. */
export const STRESS_TREND_BAR_H = 20;
export const STRESS_TREND_BAR_GAP = 8;

/**
 * Deactivated trend bar outline: SVG `pathLength` dash pattern — short marks, tight gaps (many dots).
 */
export const DEACTIVATED_TREND_OUTLINE_PATH_LENGTH = 100;
export const DEACTIVATED_TREND_OUTLINE_STROKE_DASHARRAY = "2 3.5";

export function getStressTrendRowsStackStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    gap: STRESS_TREND_BAR_GAP,
    width: "100%",
  };
}

export function getStressTrendRowTrackStyles(): CSSProperties {
  return {
    position: "relative",
    width: "100%",
    height: STRESS_TREND_BAR_H,
    flexShrink: 0,
  };
}

/**
 * Segment on **normalized** timeline [0,1] (not week 1…5). `start` / `end` in [0,1].
 */
export function getStressTrendBarSegmentStyles(
  start: number,
  end: number,
  backgroundColor: string,
): CSSProperties {
  const r = STRESS_TREND_BAR_H / 2;
  const leftPct = start * 100;
  const widthPct = Math.max(0, (end - start) * 100);
  return {
    position: "absolute",
    left: `${leftPct}%`,
    width: `${widthPct}%`,
    top: 0,
    height: STRESS_TREND_BAR_H,
    minWidth: widthPct > 0 ? 2 : 0,
    backgroundColor,
    borderRadius: r,
    boxSizing: "border-box",
  };
}

const BAR_LABEL_PAD = 16;

/** Subbody, hierarchy 3; right side inside the segment with 16px inset. */
export function getStressBarSegmentDayLabelStyles(): CSSProperties {
  return {
    position: "absolute",
    right: BAR_LABEL_PAD,
    top: 0,
    bottom: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    margin: 0,
    padding: 0,
    maxWidth: `calc(100% - ${BAR_LABEL_PAD * 2}px)`,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    fontWeight: fontWeight.regular,
    color: colors.textHierarchy3,
    whiteSpace: "nowrap",
    pointerEvents: "none",
  };
}

export function getStressTrendBaselineStyles(): CSSProperties {
  return {
    margin: 0,
    border: "none",
    borderTop: `1px solid ${colors.textHierarchy4}`,
    width: "100%",
    height: 0,
    flexShrink: 0,
  };
}

/** Ticks 1…5 (weeks) on the same scale as bar segments. */
export function getStressTrendAxisRowStyles(): CSSProperties {
  return {
    position: "relative",
    width: "100%",
    minHeight: lineHeight.subbody,
    marginTop: 4,
    boxSizing: "border-box",
  };
}

const AXIS_N = STRESS_TREND_WEEK_AXIS_COUNT;
const AXIS_SPAN = STRESS_TREND_WEEK_SPAN;

export function getStressTrendAxisTickLabelStyles(tick: number): CSSProperties {
  const t = (tick - 1) / AXIS_SPAN;
  const base: CSSProperties = {
    position: "absolute",
    top: 0,
    margin: 0,
    padding: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    fontWeight: fontWeight.regular,
    color: colors.textHierarchy3,
  };
  if (tick === 1) {
    return { ...base, left: 0, transform: "none", textAlign: "left" as const };
  }
  if (tick === AXIS_N) {
    return {
      ...base,
      left: "100%",
      transform: "translateX(-100%)",
      textAlign: "right" as const,
    };
  }
  return {
    ...base,
    left: `${t * 100}%`,
    transform: "translateX(-50%)",
    textAlign: "center" as const,
  };
}

const axisSubbodyBase: CSSProperties = {
  position: "absolute",
  top: 0,
  margin: 0,
  padding: 0,
  fontFamily: fontFamily.sans,
  fontSize: fontSize.subbody,
  lineHeight: lineHeight.subbody,
  fontWeight: fontWeight.regular,
  color: colors.textHierarchy3,
};

/**
 * Calendar month tick at normalized `t` in [0,1]. Same align rules as the legacy week-5 tick helper.
 */
export function getStressCalAxisTickLabelStyles(
  t: number,
  isFirst: boolean,
  isLast: boolean,
): CSSProperties {
  if (isFirst && isLast) {
    return {
      ...axisSubbodyBase,
      left: `${t * 100}%`,
      transform: "translateX(-50%)",
      textAlign: "center" as const,
    };
  }
  if (isFirst) {
    return { ...axisSubbodyBase, left: 0, transform: "none", textAlign: "left" as const };
  }
  if (isLast) {
    return {
      ...axisSubbodyBase,
      left: "100%",
      transform: "translateX(-100%)",
      textAlign: "right" as const,
    };
  }
  return {
    ...axisSubbodyBase,
    left: `${t * 100}%`,
    transform: "translateX(-50%)",
    textAlign: "center" as const,
  };
}

/** Same span and right padding as behaviour chart legend column (`getLegendColumnStyles` / `getSubtitleLegendRowStyles`). */
export function getStressTrendLegendRowStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    flexWrap: "wrap",
    gap: 8,
    width: CARD_W,
    maxWidth: "100%",
    paddingLeft: 16,
    paddingRight: 10,
    boxSizing: "border-box",
  };
}

export function getStressTrendLegendTextStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    fontWeight: fontWeight.regular,
    color: colors.textHierarchy2,
    whiteSpace: "nowrap",
  };
}

export function getStressTrendLegendSwatchStyles(fill: string): CSSProperties {
  return {
    width: 16,
    height: 16,
    borderRadius: 5,
    backgroundColor: fill,
    flexShrink: 0,
  };
}

/**
 * Horizontal chart: not sticky — scroll to see timeline start. Pair with `month-h-scroll` to hide scrollbar.
 */
export function getStressTrendHScrollTrackStyles(): CSSProperties {
  return {
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "row",
    width: "100%",
    maxWidth: CARD_W,
    alignSelf: "flex-start",
    overflowX: "auto",
    overflowY: "hidden",
    scrollBehavior: "smooth",
    WebkitOverflowScrolling: "touch",
    overscrollBehaviorX: "contain",
    touchAction: "pan-x",
    boxSizing: "border-box",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
  };
}
