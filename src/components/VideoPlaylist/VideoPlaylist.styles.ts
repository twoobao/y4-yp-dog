import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, lineHeight } from "@/theme";
import chevronForwardUrl from "../../../svg icon/Property 1=chevron_forward_48dp_C9CBE0_FILL0_wght700_GRAD0_opsz48 1.svg?url";

/** Dotted line: 2px mark + gap; period shortened ~30% vs 10px for denser dashes. */
const TIMELINE_DOT = colors.textHierarchy4;
/** Was 10px per segment; 30% more dots ⇒ period ÷ 1.3. */
const TIMELINE_DOT_REPEAT_PX = 10 / 1.3;
/** Dot is 16px; list `paddingLeft` 31px ⇒ column center = 31 + 8. Line is 1px, center with translateX(-50%). */
type VideoPlaylistLayout = "default" | "popup";

function getLayoutMetrics(layout: VideoPlaylistLayout) {
  if (layout === "popup") {
    return {
      rootWidth: 238,
      rootOpenMinHeight: 322,
      listInsetLeft: 26,
      listTextWidth: 185,
      timelineXCenter: 34,
      chevronInset: 101,
    };
  }
  return {
    rootWidth: 356,
    rootOpenMinHeight: 322,
    listInsetLeft: 31,
    listTextWidth: 185,
    timelineXCenter: 39,
    chevronInset: 160,
  };
}

/** Breathing room below the last line before the chevron (separate from timeline height). */
export const COLLAPSED_LIST_PADDING_BOTTOM_PX = 40;

export function getVideoPlaylistListSectionSpacerStyles(): CSSProperties {
  return {
    width: 1,
    minHeight: COLLAPSED_LIST_PADDING_BOTTOM_PX,
  };
}

/** `paddingTop` 20 + half of 16px dot = center of first marker. */
const TIMELINE_TOP_TO_FIRST_DOT_CENTER_PX = 20 + 8;

export function getVideoPlaylistRootStyles(
  opened: boolean,
  layout: VideoPlaylistLayout = "default",
): CSSProperties {
  const metrics = getLayoutMetrics(layout);
  if (opened) {
    return {
      width: metrics.rootWidth,
      minHeight: metrics.rootOpenMinHeight,
      height: "auto",
      position: "relative",
      overflow: "hidden",
    };
  }
  return {
    width: metrics.rootWidth,
    height: "auto",
    position: "relative",
    overflow: "hidden",
  };
}

/**
 * Column that sizes to the last event row: dashed line from first dot center
 * to the bottom edge of the last list item (all variants, collapse/expand).
 */
export function getVideoPlaylistListSectionWrapperStyles(
  layout: VideoPlaylistLayout = "default",
): CSSProperties {
  const metrics = getLayoutMetrics(layout);
  return {
    position: "relative",
    boxSizing: "border-box",
    width: metrics.listInsetLeft + metrics.listTextWidth,
    marginLeft: 0,
    paddingTop: 20,
    paddingLeft: metrics.listInsetLeft,
    paddingRight: 0,
    paddingBottom: 0,
  };
}

export function getVideoPlaylistTimelineStyles(
  layout: VideoPlaylistLayout = "default",
): CSSProperties {
  const metrics = getLayoutMetrics(layout);
  return {
    position: "absolute",
    left: metrics.timelineXCenter,
    top: TIMELINE_TOP_TO_FIRST_DOT_CENTER_PX,
    bottom: 0,
    width: 1,
    border: "none",
    zIndex: 0,
    transform: "translateX(-50%)",
    background: `repeating-linear-gradient(to bottom, ${TIMELINE_DOT} 0 2px, transparent 2px ${TIMELINE_DOT_REPEAT_PX}px)`,
  };
}

export function getVideoPlaylistListStyles(
  layout: VideoPlaylistLayout = "default",
): CSSProperties {
  const metrics = getLayoutMetrics(layout);
  return {
    margin: 0,
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: 20,
    padding: 0,
    width: metrics.listTextWidth,
    position: "relative",
    zIndex: 1,
  };
}

const MAX_EVENT_BLUR_PX = 1.1;

export function getItemProgressBlur(
  itemIndex: number,
  itemCount: number,
): number {
  if (itemCount <= 1) return 0;
  return (itemIndex / (itemCount - 1)) * MAX_EVENT_BLUR_PX;
}

export function getVideoPlaylistItemStyles(progressBlurPx: number): CSSProperties {
  return {
    display: "flex",
    alignItems: "flex-start",
    gap: 40,
    filter: progressBlurPx > 0.01 ? `blur(${progressBlurPx.toFixed(2)}px)` : "none",
  };
}

/** Full-width row hit target for selecting an event (dot + text). */
export function getVideoPlaylistRowButtonStyles(): CSSProperties {
  return {
    display: "flex",
    alignItems: "flex-start",
    gap: 40,
    width: "100%",
    border: "none",
    background: "transparent",
    padding: 0,
    margin: 0,
    cursor: "pointer",
    textAlign: "left",
    font: "inherit",
  };
}

export function getVideoPlaylistDotStyles(active: boolean): CSSProperties {
  return {
    width: 16,
    height: 16,
    borderRadius: "50%",
    backgroundColor: active ? colors.brandRegularYellow : colors.textHierarchy4,
    flexShrink: 0,
    position: "relative",
    zIndex: 1,
  };
}

export function getVideoPlaylistTitleStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy2,
    whiteSpace: "nowrap",
  };
}

/** Second metric line (stress recovery, bark dB) — same type scale as title. */
export function getVideoPlaylistDetailStyles(): CSSProperties {
  return {
    margin: 0,
    marginTop: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy2,
    whiteSpace: "pre",
  };
}

/** Wraps title + optional detail so line boxes stack like Figma (572:1455 / 572:1512). */
export function getVideoPlaylistMetricStackStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
    lineHeight: 0,
  };
}

export function getVideoPlaylistTimeStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy4,
    whiteSpace: "nowrap",
  };
}

export function getVideoPlaylistToggleStyles(
  opened: boolean,
  layout: VideoPlaylistLayout = "default",
): CSSProperties {
  const metrics = getLayoutMetrics(layout);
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
    zIndex: 2,
    position: "absolute",
    left: metrics.chevronInset,
    bottom: 0,
    transform: opened ? "rotate(180deg)" : undefined,
  };
}

export function getVideoPlaylistToggleIconStyles(): CSSProperties {
  return {
    width: 20,
    height: 20,
    display: "block",
    flexShrink: 0,
    backgroundColor: colors.textHierarchy4,
    WebkitMaskImage: `url(${chevronForwardUrl})`,
    WebkitMaskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskImage: `url(${chevronForwardUrl})`,
    maskSize: "contain",
    maskRepeat: "no-repeat",
    maskPosition: "center",
  };
}
