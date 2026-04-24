import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

export function getPageWrapperStyles(): CSSProperties {
  return {
    minHeight: "100vh",
    backgroundColor: colors.background,
    padding: "70px 16px 120px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 32,
    boxSizing: "border-box",
  };
}

export function getHeaderStyles(): CSSProperties {
  return {
    width: "100%",
    maxWidth: 390,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  };
}

export function getTitleStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.heading,
    color: colors.textHierarchy1,
    lineHeight: lineHeight.heading,
  };
}

export function getSubtitleStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.regular,
    fontSize: fontSize.body,
    color: colors.textHierarchy3,
  };
}

export function getSectionStyles(): CSSProperties {
  return {
    width: "100%",
    maxWidth: 390,
    display: "flex",
    flexDirection: "column",
    gap: 20,
  };
}

export function getSectionTitleStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
    fontSize: fontSize.subheading,
    color: colors.textHierarchy2,
  };
}

export function getGridStyles(): CSSProperties {
  return {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(264px, 1fr))",
    gap: 24,
    width: "100%",
    justifyItems: "center",
  };
}

