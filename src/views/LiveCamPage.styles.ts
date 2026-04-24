import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

export function getLiveCamPageStyles(): CSSProperties {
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

export function getLiveCamFrameStyles(): CSSProperties {
  return {
    width: 390,
    height: 844,
    backgroundColor: colors.background,
    paddingTop: 70,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 65,
    overflow: "hidden",
  };
}

export function getLiveCamTopSectionStyles(): CSSProperties {
  return {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 72,
  };
}

export function getLiveCamHeaderStyles(): CSSProperties {
  return {
    width: "100%",
    padding: "0 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };
}

export function getLiveCamTitleStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.heading,
    fontWeight: fontWeight.bold,
    color: colors.textHierarchy1,
    lineHeight: lineHeight.heading,
  };
}

export function getLiveCamSettingsIconStyles(): CSSProperties {
  return {
    width: 36,
    height: 36,
    display: "block",
    objectFit: "contain",
  };
}
