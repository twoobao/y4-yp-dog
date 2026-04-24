import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

/** Figma node 305:326 — gallery album card (image + folder footer) */
export const CARD_WIDTH = 264;
export const CARD_HEIGHT = 486;
export const IMAGE_HEIGHT = 358;
export const FOOTER_TOP = 301;
export const FOOTER_HEIGHT = 185;
export const TAB_HEIGHT = 41;

export function getRootStyles(): CSSProperties {
  return {
    position: "relative",
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(36, 36, 36, 0.14)",
  };
}

export function getImageAreaStyles(): CSSProperties {
  return {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: IMAGE_HEIGHT,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
    pointerEvents: "none",
  };
}

export function getImageStyles(): CSSProperties {
  return {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
  };
}

export function getFooterStackStyles(): CSSProperties {
  return {
    position: "absolute",
    left: 0,
    top: FOOTER_TOP,
    width: CARD_WIDTH,
    height: FOOTER_HEIGHT,
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
  };
}

export function getTabHostStyles(): CSSProperties {
  return {
    position: "relative",
    height: TAB_HEIGHT,
    width: "100%",
    flexShrink: 0,
    lineHeight: 0,
  };
}

export function getTabSvgWrapperStyles(): CSSProperties {
  return {
    display: "block",
    width: "100%",
    height: TAB_HEIGHT,
    flexShrink: 0,
  };
}

export function getYellowPanelStyles(): CSSProperties {
  return {
    flex: "1 0 0",
    minHeight: 0,
    width: "100%",
    backgroundColor: colors.brandRegularYellow,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1,
    padding: "16px 10px 10px 16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    boxSizing: "border-box",
  };
}

export function getFooterInnerStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    alignItems: "flex-start",
    width: "100%",
  };
}

export function getTitleStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
    fontSize: fontSize.subheading,
    color: colors.textOnBrand,
    lineHeight: lineHeight.subheading,
    width: "100%",
    whiteSpace: "normal",
    overflowWrap: "break-word",
    wordBreak: "break-word",
  };
}
