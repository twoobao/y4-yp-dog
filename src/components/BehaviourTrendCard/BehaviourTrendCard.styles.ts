import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import { DURATION_LABEL_BAND_H } from "./behaviourWeekModel";

export const CARD_W = 358;
/** Used as min height; card grows with content so nothing is clipped. */
export const CARD_H = 452;
/** Space between folder-tab row and first body block (week charts or day highlight). */
export const FOLDER_TAB_TO_BODY = 20;
/** Gap between highlight, playlist, and “Activeness in the day” (day view). */
export const BEHAVIOUR_SECTION_GAP = 20;

export function getBehaviourDayPageColumnStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    width: "100%",
    gap: BEHAVIOUR_SECTION_GAP,
    paddingTop: FOLDER_TAB_TO_BODY,
    boxSizing: "border-box",
  };
}
export const TAB_H = 42;

/** Horizontal padding for chart dashed lines, bottom baseline, and duration row (same width lines). */
export const CHART_H_INSET = 32;

export function getRootStyles(options?: { unfilledTabBed?: boolean }): CSSProperties {
  return {
    width: CARD_W,
    minHeight: CARD_H,
    height: "auto",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    borderRadius: 20,
    overflow: "visible",
    backgroundColor: options?.unfilledTabBed ? "transparent" : colors.white,
    boxSizing: "border-box",
  };
}

/** White panel under folder tabs when the tab “bed” is transparent (e.g. Analytics). */
export function getCardBodyPanelStyles(): CSSProperties {
  return {
    width: "100%",
    backgroundColor: colors.white,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    boxSizing: "border-box",
  };
}

/** Row of three equal folder-tab caps (same `FolderTabSvg` geometry as gallery cards). */
export function getFolderTabStripStyles(): CSSProperties {
  return {
    position: "relative",
    width: CARD_W,
    height: TAB_H,
    flexShrink: 0,
  };
}

export function getFolderTabLayerStyles(zIndex: number): CSSProperties {
  return {
    position: "absolute",
    inset: 0,
    height: TAB_H,
    zIndex,
  };
}

export function getFolderTabSvgWrapStyles(): CSSProperties {
  return {
    display: "block",
    width: "100%",
    height: TAB_H,
    lineHeight: 0,
  };
}

export function getFolderTabButtonsRowStyles(): CSSProperties {
  return {
    position: "absolute",
    inset: 0,
    zIndex: 10,
  };
}

export function getFolderTabHitTargetStyles(
  disabled: boolean,
  selected: boolean,
  left: number,
  padding: string,
): CSSProperties {
  return {
    position: "absolute",
    left,
    width: "max-content",
    top: 0,
    minHeight: TAB_H,
    border: "none",
    background: "transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    font: "inherit",
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: selected ? colors.textHierarchy3 : colors.textHierarchy4,
    display: "inline-flex",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    padding,
    margin: 0,
    opacity: 1,
    textDecoration: "none",
    boxSizing: "border-box",
  };
}

export function getBodyStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    alignItems: "stretch",
    width: "100%",
    paddingBottom: 10,
    boxSizing: "border-box",
  };
}

/** Week tab: body under folder caps, with Figma spacing to first section. */
export function getWeekBodyStyles(): CSSProperties {
  return {
    ...getBodyStyles(),
    paddingTop: FOLDER_TAB_TO_BODY,
  };
}

/** Month tab: `overflow: visible` so the sticky horizontal scroll track can stick in the page. */
export function getMonthBodyStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "100%",
    maxWidth: CARD_W,
    paddingTop: FOLDER_TAB_TO_BODY,
    boxSizing: "border-box",
    overflow: "visible",
  };
}

/**
 * Sticks under the top of the viewport when the page scrolls; snap makes each year column land cleanly.
 * Timeline starts at 2024, scroll from there toward the current year.
 */
export function getMonthHScrollTrackStyles(): CSSProperties {
  return {
    position: "sticky",
    top: 0,
    zIndex: 8,
    backgroundColor: colors.white,
    display: "flex",
    flexDirection: "row",
    width: "100%",
    maxWidth: CARD_W,
    alignSelf: "flex-start",
    overflowX: "auto",
    overflowY: "hidden",
    scrollSnapType: "x mandatory",
    scrollBehavior: "smooth",
    WebkitOverflowScrolling: "touch",
    overscrollBehaviorX: "contain",
    touchAction: "pan-x",
    boxSizing: "border-box",
    isolation: "isolate",
  };
}

export function getMonthYearPanelStyles(): CSSProperties {
  return {
    width: CARD_W,
    minWidth: CARD_W,
    maxWidth: CARD_W,
    flexShrink: 0,
    scrollSnapAlign: "start",
    scrollSnapStop: "always",
    boxSizing: "border-box",
  };
}

/** @deprecated Prefer `getMonthViewIndicator*` (Figma 551:1748). */
export function getMonthYearLabelStyles(): CSSProperties {
  return {
    margin: "0 0 6px 0",
    padding: "0 16px",
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    fontWeight: fontWeight.bold,
    color: colors.textHierarchy2,
  };
}

/** Figma 551:1748 — row above month charts; `MM.YYYY` left-aligned with section titles. */
export function getMonthViewIndicatorRowStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    width: "100%",
    margin: "0 0 6px 0",
    paddingLeft: 16,
    paddingRight: 16,
    minHeight: 30,
    boxSizing: "border-box",
  };
}

/** Figma 551:1750 — body (18) regular, hierarchy 3. */
export function getMonthViewIndicatorLabelStyles(): CSSProperties {
  return {
    margin: 0,
    padding: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
    color: colors.textHierarchy3,
    whiteSpace: "nowrap",
  };
}

export function getSectionBlockStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    width: "100%",
  };
}

export function getSectionTitleRowStyles(): CSSProperties {
  return {
    padding: "0 16px",
    width: "100%",
    boxSizing: "border-box",
  };
}

export function getSectionTitleStyles(): CSSProperties {
  return {
    margin: 0,
    color: colors.textHierarchy2,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
  };
}

export function getSubtitleLegendRowStyles(): CSSProperties {
  return {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    width: CARD_W,
    boxSizing: "border-box",
    marginTop: 2,
  };
}

export function getAvgCaptionStyles(): CSSProperties {
  return {
    margin: 0,
    padding: "0 16px",
    color: colors.textHierarchy3,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    flex: "1 1 auto",
    minWidth: 0,
  };
}

export function getLegendColumnStyles(): CSSProperties {
  return {
    width: 125.5,
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 4,
    paddingRight: 10,
    boxSizing: "border-box",
  };
}

export function getLegendRowStyles(): CSSProperties {
  return {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
  };
}

export function getLegendDottedLineStyles(color: string): CSSProperties {
  return {
    width: 20.5,
    flexShrink: 0,
    border: "none",
    borderTop: `1px dashed ${color}`,
    margin: 0,
    alignSelf: "center",
  };
}

export function getLegendTextBjornStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.brandRegularYellow,
    width: 95,
  };
}

export function getLegendTextSecondaryStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy3,
    width: 95,
  };
}

export function getChartShellStyles(chartHeight: number): CSSProperties {
  return {
    position: "relative",
    width: CARD_W,
    height: chartHeight,
    marginTop: 8,
    boxSizing: "border-box",
  };
}

export function getBarsRowStyles(barRowHeight: number): CSSProperties {
  return {
    position: "absolute",
    left: CHART_H_INSET,
    right: CHART_H_INSET,
    bottom: 0,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: barRowHeight,
  };
}

export function getBarStyles(
  heightPx: number,
  tone: "alert" | "regular" | "highlight",
): CSSProperties {
  const fill =
    tone === "alert"
      ? colors.emergencyRed
      : tone === "highlight"
        ? colors.brandRegularYellow
        : colors.textHierarchy4;

  return {
    width: 28,
    height: heightPx,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    backgroundColor: fill,
    flexShrink: 0,
  };
}

/** 12 month bars in one row: same chart inset as the week, tighter equal flex columns. */
export function getMonthBarsRowStyles(barRowHeight: number): CSSProperties {
  return {
    position: "absolute",
    left: CHART_H_INSET,
    right: CHART_H_INSET,
    bottom: 0,
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 3,
    height: barRowHeight,
  };
}

export function getMonthBarStyles(
  heightPx: number,
  tone: "alert" | "regular" | "highlight",
): CSSProperties {
  const b = getBarStyles(heightPx, tone);
  return {
    ...b,
    width: "auto",
    flex: "1 1 0",
    minWidth: 0,
    maxWidth: 26,
  };
}

export function getRefLineStyles(topPx: number, lineColor: string): CSSProperties {
  return {
    position: "absolute",
    left: CHART_H_INSET,
    right: CHART_H_INSET,
    top: topPx,
    height: 0,
    border: "none",
    borderTop: `1px dashed ${lineColor}`,
    margin: 0,
    pointerEvents: "none",
  };
}

/** Solid baseline under the bars: hierarchy 4, same horizontal span as the dashed ref lines. */
export function getChartBottomBaselineStyles(): CSSProperties {
  return {
    position: "absolute",
    left: CHART_H_INSET,
    right: CHART_H_INSET,
    bottom: 0,
    height: 0,
    border: "none",
    borderTop: `1px solid ${colors.textHierarchy4}`,
    margin: 0,
    pointerEvents: "none",
  };
}

export function getDurationValueNumStyles(): CSSProperties {
  return {
    margin: 0,
    fontSize: 18,
    lineHeight: "20px",
    height: 20,
  };
}

export function getDurationValueUnitStyles(): CSSProperties {
  return {
    margin: 0,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
  };
}

export function getDurationLabelRowStyles(): CSSProperties {
  return {
    position: "absolute",
    left: CHART_H_INSET,
    right: CHART_H_INSET,
    top: 0,
    height: DURATION_LABEL_BAND_H,
    minHeight: DURATION_LABEL_BAND_H,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-start",
    gap: 12,
    pointerEvents: "none",
  };
}

export function getYLabelClusterStyles(topPx: number, align: "grey" | "yellow"): CSSProperties {
  return {
    position: "absolute",
    left: 16,
    top: topPx,
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 2,
    fontFamily: fontFamily.sans,
    lineHeight: lineHeight.subbody,
    color: align === "yellow" ? colors.brandRegularYellow : colors.textHierarchy3,
    pointerEvents: "none",
  };
}

export function getYLabelNumberStyles(isLarge: boolean): CSSProperties {
  return {
    margin: 0,
    fontSize: isLarge ? fontSize.body : fontSize.subbody,
    fontWeight: fontWeight.regular,
    lineHeight: 1,
  };
}

export function getYLabelUnitStyles(): CSSProperties {
  return {
    margin: 0,
    fontSize: fontSize.subbody,
    fontWeight: fontWeight.regular,
    paddingBottom: 1,
  };
}

export function getDateRowStyles(): CSSProperties {
  return {
    marginTop: 8,
    padding: "0 32px 4px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: CARD_W,
    boxSizing: "border-box",
  };
}

export function getDatePillButtonStyles(): CSSProperties {
  return {
    border: "none",
    background: "transparent",
    padding: "4px 10px",
    margin: 0,
    cursor: "pointer",
    font: "inherit",
    borderRadius: 20,
    width: 28,
    minWidth: 28,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  };
}

export function getDatePillTextStyles(active: boolean): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: active ? colors.brandRegularYellow : colors.textHierarchy3,
    whiteSpace: "nowrap",
  };
}

export function getMonthDateRowStyles(): CSSProperties {
  return {
    marginTop: 8,
    padding: "0 6px 4px 6px",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: CARD_W,
    boxSizing: "border-box",
    gap: 2,
  };
}

export function getMonthDatePillTextStyles(toneHighlight: boolean): CSSProperties {
  return {
    ...getDatePillTextStyles(toneHighlight),
    fontSize: "11px",
  };
}

export function getFooterSpacerStyles(): CSSProperties {
  return {
    height: 10,
    width: 52.5,
    alignSelf: "flex-end",
    marginRight: 10,
  };
}

/** Day tab: Figma 393:1706 — “Activeness in the day” + 24h line chart (no duplicate folder / sub-tabs). */
export const DAY_CHART_H = 200;

export function getDayViewRootStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    width: "100%",
    gap: 20,
    boxSizing: "border-box",
  };
}

export function getDaySectionTitleStyles(): CSSProperties {
  return {
    margin: 0,
    padding: "0 16px",
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
    color: colors.textHierarchy2,
  };
}

export function getDayChartShellStyles(): CSSProperties {
  return {
    position: "relative",
    width: CARD_W,
    height: DAY_CHART_H,
    backgroundColor: colors.white,
    overflow: "hidden",
    boxSizing: "border-box",
  };
}

export function getDayYLabelTextStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy3,
  };
}

export function getDayYLabelRowStyles(leftPx: number, topPx: number): CSSProperties {
  return {
    position: "absolute",
    left: leftPx,
    top: topPx,
    margin: 0,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  };
}

export function getDayYLabelStyles(topPx: number): CSSProperties {
  return {
    position: "absolute",
    left: 27,
    top: topPx,
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy3,
  };
}

/** `left` is the horizontal center in px; label is centered for alignment with the time axis. */
export function getDayXLabelStyles(xCenter: number, topPx = 160): CSSProperties {
  return {
    position: "absolute",
    left: xCenter,
    top: topPx,
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy3,
    transform: "translateX(-50%)",
  };
}
