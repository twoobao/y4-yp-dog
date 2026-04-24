import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

/** Match Recent gallery: space to scroll last content above the fixed bottom nav. */
export const GALLERY_SCROLL_END_PADDING = 88;

export function getGalleryPageStyles(): CSSProperties {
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

export function getGalleryPhoneFrameStyles(): CSSProperties {
  return {
    width: 390,
    height: 844,
    backgroundColor: colors.background,
    overflow: "hidden",
    position: "relative",
  };
}

export function getGalleryHeaderStyles(): CSSProperties {
  return {
    marginTop: 70,
    width: "100%",
    padding: "0 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxSizing: "border-box",
  };
}

export function getGalleryTitleStyles(): CSSProperties {
  return {
    margin: 0,
    color: colors.textHierarchy1,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.heading,
    lineHeight: lineHeight.heading,
  };
}

export function getGalleryFilterRowStyles(): CSSProperties {
  return {
    marginTop: 26,
    width: "100%",
    paddingLeft: 16,
    boxSizing: "border-box",
  };
}

export function getGalleryRailViewportStyles(): CSSProperties {
  return {
    marginTop: 16,
    width: "100%",
    overflowX: "auto",
    overflowY: "hidden",
    WebkitOverflowScrolling: "touch",
    scrollbarWidth: "none",
    paddingBottom: 6,
  };
}

export function getGalleryRailTrackStyles(): CSSProperties {
  return {
    display: "flex",
    alignItems: "center",
    gap: 16,
    width: "max-content",
    paddingLeft: 16,
    paddingRight: 16,
  };
}

export function getGalleryFabStyles(): CSSProperties {
  return {
    position: "absolute",
    right: 30,
    bottom: 144,
    backgroundColor: colors.background,
    border: `2px solid ${colors.textHierarchy4}`,
    boxShadow: "0 2px 0 rgba(36, 36, 36, 0.08)",
  };
}

export function getGalleryOverlayStyles(): CSSProperties {
  return {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1200,
    padding: 16,
    boxSizing: "border-box",
  };
}
