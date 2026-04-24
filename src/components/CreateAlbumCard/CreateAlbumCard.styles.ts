import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

/** Figma node 380:359 — “Gallery card / add album card add” */
export const CARD_WIDTH = 264;
export const CARD_HEIGHT = 236;
const TAB_HEIGHT = 41;

export function getRootStyles(): CSSProperties {
  return {
    position: "relative",
    width: CARD_WIDTH,
    height: "auto",
    minHeight: CARD_HEIGHT,
    borderRadius: 20,
    overflow: "hidden",
    boxShadow: "0 10px 28px rgba(36, 36, 36, 0.14)",
    backgroundColor: "transparent",
  };
}

export function getInnerStackStyles(): CSSProperties {
  return {
    position: "relative",
    left: 0,
    top: 0,
    width: CARD_WIDTH,
    height: "auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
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

export function getTabSvgStyles(): CSSProperties {
  return {
    display: "block",
    width: "100%",
    height: TAB_HEIGHT,
    flexShrink: 0,
  };
}

/**
 * White tray — spacing per layout spec: 16px horizontal inset on label row,
 * 16px vertical gaps between stacked rows (see Figma dev overlay).
 */
export function getBodyStyles(): CSSProperties {
  return {
    backgroundColor: colors.white,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginTop: -1,
    padding: 16,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 16,
    flex: "1 0 auto",
    minHeight: 0,
    width: "100%",
    boxSizing: "border-box",
  };
}

export function getFieldsColumnStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 16,
    width: "100%",
    position: "relative",
    flexShrink: 0,
  };
}

/** “Album name” — 16px horizontal padding, left-aligned (layout spec). */
export function getAlbumNameLabelRowStyles(): CSSProperties {
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingLeft: 16,
    paddingRight: 16,
    width: "100%",
    boxSizing: "border-box",
  };
}

export function getAlbumNameLabelTextStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.regular,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy3,
    whiteSpace: "nowrap",
  };
}

/** “Ankle sprain” — Figma `381:374` / `I381:374;381:381` */
export function getAlbumTitleFieldStyles(): CSSProperties {
  return {
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: colors.white,
    border: `1px solid ${colors.textHierarchy4}`,
    borderRadius: 20,
    padding: "2px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    minHeight: 36,
  };
}

export function getAlbumTitleFieldTextStyles(): CSSProperties {
  return {
    margin: 0,
    flex: "1 1 0",
    minWidth: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
    fontSize: fontSize.subheading,
    lineHeight: lineHeight.subheading,
    color: colors.textHierarchy2,
    textAlign: "left",
  };
}

/** Editable album name — auto-growing textarea styled to match the alertAlbumTitle pill */
export function getAlbumNameInputStyles(): CSSProperties {
  return {
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: colors.white,
    border: `1px solid ${colors.textHierarchy4}`,
    borderRadius: 20,
    padding: "8px 16px",
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
    fontSize: fontSize.subheading,
    lineHeight: lineHeight.subheading,
    color: colors.textHierarchy2,
    outline: "none",
    resize: "none",
    overflow: "hidden",
    display: "block",
  };
}
