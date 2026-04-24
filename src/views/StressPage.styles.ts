import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

const W = 390;
const H = 844;
const H_PAD = 20;
const GAP = 16;

export function getStressPageRootStyles(): CSSProperties {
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

export function getStressPageFrameStyles(): CSSProperties {
  return {
    width: W,
    height: H,
    backgroundColor: colors.background,
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    overflow: "hidden",
    boxSizing: "border-box",
  };
}

export function getStressScrollHostStyles(): CSSProperties {
  return {
    flex: 1,
    minHeight: 0,
    overflowX: "hidden",
    overflowY: "auto",
    WebkitOverflowScrolling: "touch",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
  };
}

export function getStressScrollContentStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    paddingLeft: H_PAD,
    paddingRight: H_PAD,
    paddingBottom: 88,
    boxSizing: "border-box",
  };
}

/** Back + “Stress” (Figma 394:1888). */
export function getStressPageTopBarStyles(): CSSProperties {
  return {
    marginTop: 70,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    boxSizing: "border-box",
  };
}

export function getStressPageTitleGroupStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: GAP,
  };
}

export function getStressPageBackButtonStyles(): CSSProperties {
  return {
    width: 36,
    height: 36,
    border: "none",
    background: "transparent",
    padding: 0,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  };
}

export function getStressPageTitleTextStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subheading,
    lineHeight: lineHeight.subheading,
    fontWeight: fontWeight.bold,
    color: colors.textHierarchy1,
  };
}

export function getStressPageHeaderIconButtonStyles(): CSSProperties {
  return {
    width: 36,
    height: 36,
    border: "none",
    background: "transparent",
    padding: 0,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  };
}

export function getStressPageIconImgStyles(): CSSProperties {
  return {
    width: 30,
    height: 30,
    display: "block",
    objectFit: "contain",
  };
}

export function getStressSectionSpacer16Styles(): CSSProperties {
  return { marginTop: GAP, width: "100%" };
}

export function getStressDateRowStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    flexWrap: "nowrap",
    alignItems: "center",
    alignSelf: "center",
    width: "100%",
    maxWidth: 355,
    justifyContent: "space-between",
    paddingLeft: 8,
    paddingRight: 8,
    boxSizing: "border-box",
  };
}

export function getStressDatePillButtonStyles(selected: boolean): CSSProperties {
  return {
    flex: "0 0 auto",
    width: 77,
    minHeight: 56,
    borderRadius: 20,
    border: `1px solid ${colors.textHierarchy4}`,
    backgroundColor: colors.white,
    color: selected ? colors.brandRegularYellow : colors.textHierarchy2,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "4px 10px",
    boxSizing: "border-box",
    cursor: "pointer",
    fontFamily: fontFamily.sans,
  };
}

export function getStressDatePillDowStyles(): CSSProperties {
  return {
    margin: 0,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
  };
}

export function getStressDatePillDayStyles(): CSSProperties {
  return {
    margin: 0,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
  };
}

export function getStressClipsBlockStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    width: "100%",
    maxWidth: 355,
    alignSelf: "center",
  };
}
