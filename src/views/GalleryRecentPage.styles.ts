import type { CSSProperties } from "react";
import { colors, fontWeight } from "@/theme";

const W = 390;
const H = 844;
const HERO_H = 497;
/** Gap between scroll viewport and bottom of phone frame. */
const BOTTOM_INSET = 1;
/** Extra scroll padding so the last grid row can scroll fully above the fixed bottom nav (~72px bar + margin). */
const GALLERY_RECENT_SCROLL_END_PADDING = 88;

export function getGalleryRecentPageRootStyles(): CSSProperties {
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

export function getGalleryRecentFrameStyles(surface: "hero" | "neutral"): CSSProperties {
  return {
    width: W,
    height: H,
    backgroundColor: surface === "neutral" ? colors.background : colors.black,
    overflow: "hidden",
    position: "relative",
    boxSizing: "border-box",
    border: `1px solid ${colors.black}`,
  };
}

export function getGalleryRecentHeroStyles(): CSSProperties {
  return {
    position: "relative",
    width: "100%",
    height: HERO_H,
    flexShrink: 0,
    overflow: "hidden",
  };
}

export function getGalleryRecentHeroImgStyles(): CSSProperties {
  return {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };
}

/** Back + title + Select; no solid bar — sits over hero (transparent). */
export function getGalleryRecentHeaderBarStyles(): CSSProperties {
  return {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 4,
    marginTop: 0,
    paddingTop: 70,
    paddingLeft: 20,
    paddingRight: 16,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: "transparent",
  };
}

export function getGalleryRecentScrollAreaStyles(): CSSProperties {
  return {
    position: "absolute",
    left: 0,
    right: 0,
    top: HERO_H,
    bottom: BOTTOM_INSET,
    paddingBottom: GALLERY_RECENT_SCROLL_END_PADDING,
    overflowX: "hidden",
    overflowY: "auto",
    WebkitOverflowScrolling: "touch",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
    boxSizing: "border-box",
  };
}

export function getGalleryRecentGridColumnStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    gap: 1,
    width: "100%",
    paddingLeft: 1,
    paddingRight: 1,
    boxSizing: "border-box",
  };
}

export function getGalleryRecentGridRowStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    gap: 1,
    width: "100%",
    height: 105,
    boxSizing: "border-box",
  };
}

export function getGalleryRecentThumbCellStyles(interactive?: boolean): CSSProperties {
  return {
    position: "relative",
    flex: "1 1 0",
    minWidth: 0,
    height: "100%",
    overflow: "hidden",
    cursor: interactive ? "pointer" : "default",
  };
}

/** Empty slot in the last row — keeps 3-column layout after reflow. */
export function getGalleryRecentGridFillerStyles(): CSSProperties {
  return {
    flex: "1 1 0",
    minWidth: 0,
    height: "100%",
    backgroundColor: colors.black,
    boxSizing: "border-box",
  };
}

export function getGalleryRecentThumbImgStyles(): CSSProperties {
  return {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };
}

/** Figma / gallery: Add FAB at x 30, y 636 (merge with `getGalleryFabStyles()`). */
export function getGalleryRecentAddFabPositionStyles(): CSSProperties {
  return {
    position: "absolute",
    left: 30,
    top: 636,
    right: "auto",
    bottom: "auto",
    zIndex: 5,
  };
}

/** Select mode: delete FAB at prior mic position (right 30, y 636). */
export function getGalleryRecentDeleteFabPositionStyles(): CSSProperties {
  return {
    position: "absolute",
    right: 30,
    top: 636,
    left: "auto",
    bottom: "auto",
    zIndex: 5,
  };
}

export function getGalleryRecentAddOverlayStyles(): CSSProperties {
  return {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.45)",
    pointerEvents: "none",
  };
}

export function getGalleryRecentAddGlyphStyles(): CSSProperties {
  return {
    width: 44,
    height: 44,
    borderRadius: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    color: colors.textHierarchy3,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
    lineHeight: 1,
    fontWeight: fontWeight.regular,
  };
}

export function getGalleryRecentCheckBadgeStyles(selected: boolean): CSSProperties {
  return {
    position: "absolute",
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    border: selected ? "none" : `2px solid ${colors.white}`,
    backgroundColor: selected ? colors.emergencyRed : "rgba(180, 180, 180, 0.55)",
    zIndex: 2,
  };
}

export function getGalleryRecentCheckIconStyles(selected: boolean): CSSProperties {
  return {
    width: 14,
    height: 14,
    display: "block",
    objectFit: "contain",
    filter: selected ? "brightness(0) invert(1)" : "brightness(0) invert(1)",
    opacity: selected ? 1 : 0.95,
  };
}

export function getGalleryRecentTrashOverlayStyles(): CSSProperties {
  return {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    pointerEvents: "none",
  };
}

export function getGalleryRecentTrashCircleStyles(): CSSProperties {
  return {
    width: 52,
    height: 52,
    borderRadius: "50%",
    backgroundColor: colors.emergencyRed,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
}

export function getGalleryRecentTrashIconStyles(): CSSProperties {
  return {
    width: 26,
    height: 26,
    display: "block",
    objectFit: "contain",
    filter: "brightness(0) invert(1)",
  };
}
