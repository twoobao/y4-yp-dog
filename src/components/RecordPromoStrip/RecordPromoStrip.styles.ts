import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import { CARD_W } from "@/components/BehaviourTrendCard/BehaviourTrendCard.styles";

const STRIP_H = 128;
const CHEVRON_W = 77;

export function getRecordPromoStripStyles(interactive: boolean): CSSProperties {
  return {
    width: "100%",
    maxWidth: CARD_W,
    height: STRIP_H,
    boxSizing: "border-box",
    borderRadius: 20,
    backgroundColor: colors.brandRegularYellow,
    color: colors.textOnBrand,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    flexShrink: 0,
    cursor: interactive ? "pointer" : "default",
  };
}

export function getRecordPromoTextBlockStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: 0,
    minWidth: 0,
    flex: 1,
  };
}

export function getRecordPromoTitleStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subheading,
    lineHeight: lineHeight.subheading,
    fontWeight: fontWeight.bold,
    color: colors.textOnBrand,
  };
}

export function getRecordPromoSubtitleStyles(): CSSProperties {
  return {
    margin: 0,
    marginTop: 4,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
    color: colors.textOnBrand,
    whiteSpace: "nowrap",
  };
}

export function getRecordPromoChevronBoxStyles(): CSSProperties {
  return {
    width: CHEVRON_W,
    height: "100%",
    minHeight: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  };
}

export function getRecordPromoChevronStyles(): CSSProperties {
  return {
    width: 28,
    height: 28,
    display: "block",
    objectFit: "contain",
    filter: "brightness(0) invert(1)",
  };
}
