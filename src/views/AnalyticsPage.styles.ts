import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

const PAGE_W = 390;
const PAGE_H = 844;
const H_INSET = 20;
/** Figma: title row under status area; “Analytics” 48pt bold. */
const TITLE_TOP = 70;
/** Bottom nav overlay (72) + breathing room. */
const SCROLL_PAD_BOTTOM = 88;

export function getAnalyticsPageStyles(): CSSProperties {
  return {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: colors.surfaceDark,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
  };
}

export function getAnalyticsFrameStyles(): CSSProperties {
  return {
    width: PAGE_W,
    height: PAGE_H,
    backgroundColor: colors.background,
    overflow: "hidden",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    boxSizing: "border-box",
  };
}

export function getAnalyticsScrollHostStyles(): CSSProperties {
  return {
    flex: 1,
    minHeight: 0,
    overflowX: "hidden",
    overflowY: "auto",
    WebkitOverflowScrolling: "touch",
    position: "relative",
    zIndex: 0,
    scrollbarWidth: "none",
    msOverflowStyle: "none",
  };
}

export function getAnalyticsScrollContentStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    paddingLeft: H_INSET,
    paddingRight: H_INSET,
    paddingBottom: SCROLL_PAD_BOTTOM,
    boxSizing: "border-box",
  };
}

/** Same pattern as Gallery header: title + dropdown control. */
export function getAnalyticsTitleRowStyles(): CSSProperties {
  return {
    margin: 0,
    marginTop: TITLE_TOP,
    width: "100%",
    padding: 0,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    boxSizing: "border-box",
  };
}

export function getAnalyticsTitleStyles(): CSSProperties {
  return {
    margin: 0,
    color: colors.textHierarchy1,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.heading,
    lineHeight: lineHeight.heading,
  };
}

/** Three 96pt tiles: fit 318 on 358 content with space-between. */
export function getAnalyticsGlanceRowStyles(): CSSProperties {
  return {
    marginTop: 20,
    display: "flex",
    flexDirection: "row",
    flexWrap: "nowrap",
    alignItems: "flex-start",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 358,
    alignSelf: "center",
    boxSizing: "border-box",
  };
}

export function getAnalyticsMainStackStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    width: "100%",
    maxWidth: 358,
    alignSelf: "center",
    marginTop: 20,
    gap: 16,
  };
}
