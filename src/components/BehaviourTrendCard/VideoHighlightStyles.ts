import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, lineHeight, fontWeight } from "@/theme";
import { CARD_W } from "./BehaviourTrendCard.styles";

const CARD_EDGE_INSET = 16;
const HIGHLIGHT_BASE_H = 200;

export const videoHighlightWrap: CSSProperties = {
  position: "relative",
  width: `calc(100% - ${2 * CARD_EDGE_INSET}px)`,
  maxWidth: CARD_W - 2 * CARD_EDGE_INSET,
  marginLeft: CARD_EDGE_INSET,
  marginRight: CARD_EDGE_INSET,
  aspectRatio: `${CARD_W} / ${HIGHLIGHT_BASE_H}`,
  borderRadius: 20,
  overflow: "hidden",
  boxSizing: "border-box",
  flexShrink: 0,
  alignSelf: "center",
};

export function getVideoHighlightTimelineBarStyles(): CSSProperties {
  return {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 4,
    padding: "10px 12px 12px",
    background:
      "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 50%, transparent 100%)",
    display: "flex",
    flexDirection: "column",
    gap: 6,
    boxSizing: "border-box",
  };
}

export function getVideoHighlightTimeTextStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    fontWeight: fontWeight.regular,
    color: colors.textOnBrand,
  };
}

export function getVideoHighlightRangeInputStyles(): CSSProperties {
  return {
    width: "100%",
    height: 8,
    WebkitAppearance: "none" as const,
    appearance: "none",
  };
}
