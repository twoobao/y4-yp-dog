import type { CSSProperties } from "react";
import { colors } from "@/theme";

export function getBottomNavContainerStyles(): CSSProperties {
  return {
    width: "100%",
    maxWidth: 390,
    backgroundColor: colors.textHierarchy1,
    border: `1px solid ${colors.textHierarchy1}`,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "4px 40px",
    height: 72,
  };
}

export function getBottomNavItemStyles(isInteractive: boolean): CSSProperties {
  return {
    width: 36,
    height: 36,
    border: "none",
    background: "transparent",
    padding: 0,
    margin: 0,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: isInteractive ? "pointer" : "default",
    opacity: isInteractive ? 1 : 0.9,
  };
}

export function getBottomNavIconStyles(isActive: boolean): CSSProperties {
  return {
    width: 30,
    height: 30,
    display: "block",
    objectFit: "contain",
    filter: isActive
      ? "brightness(0) saturate(100%) invert(81%) sepia(80%) saturate(1538%) hue-rotate(358deg) brightness(95%) contrast(88%)"
      : "none",
  };
}
