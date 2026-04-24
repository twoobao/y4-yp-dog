import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import { CARD_W } from "@/components/BehaviourTrendCard/BehaviourTrendCard.styles";

const HEADER_H = 128;

/** Spacing between the 65px icon and the value/sublabel column (Figma). */
export const SEPARATE_PAGE_HEADER_ICON_TEXT_GAP = 16;

export function getSeparatePageHeaderRootStyles(): CSSProperties {
  return {
    width: CARD_W,
    minHeight: HEADER_H,
    height: HEADER_H,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: SEPARATE_PAGE_HEADER_ICON_TEXT_GAP,
    boxSizing: "border-box",
    padding: "20px 16px",
    borderRadius: 20,
    backgroundColor: colors.emergencyRed,
    color: colors.textOnBrand,
  };
}

const ICON_BOX = 65;

export function getSeparatePageHeaderIconBoxStyles(overflow: boolean): CSSProperties {
  return {
    position: "relative",
    width: ICON_BOX,
    height: ICON_BOX,
    flexShrink: 0,
    overflow: overflow ? "hidden" : "visible",
  };
}

export function getSeparatePageHeaderValueStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.heading,
    lineHeight: lineHeight.heading,
    fontWeight: fontWeight.bold,
    color: colors.textOnBrand,
    whiteSpace: "nowrap" as const,
  };
}

export function getSeparatePageHeaderSubStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    fontWeight: fontWeight.regular,
    color: colors.textOnBrand,
    whiteSpace: "nowrap" as const,
  };
}

export function getSeparatePageHeaderTextBlockStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start" as const,
    justifyContent: "center" as const,
    flex: "1 1 auto" as const,
    minWidth: 0,
    paddingBottom: 4,
    boxSizing: "border-box",
  };
}

export function getSeparatePageHeaderSubwrapStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "flex-start" as const,
    justifyContent: "center" as const,
    position: "relative" as const,
  };
}
