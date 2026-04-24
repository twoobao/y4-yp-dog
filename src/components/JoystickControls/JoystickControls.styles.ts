import type { CSSProperties } from "react";
import { colors } from "@/theme";
import { buttonReset } from "@/components/Button";

export function getJoystickRowStyles(): CSSProperties {
  return {
    display: "flex",
    alignItems: "flex-end",
    gap: 5,
    width: "max-content",
  };
}

export function getDPadStyles(): CSSProperties {
  return {
    position: "relative",
    width: 220,
    height: 220,
    padding: 10,
  };
}

export function getDPadBaseStyles(): CSSProperties {
  return {
    width: 200,
    height: 200,
    borderRadius: "50%",
    backgroundColor: colors.brandRegularYellow,
  };
}

export function getDPadCenterStyles(): CSSProperties {
  return {
    position: "absolute",
    top: 78,
    left: 78,
    width: 64,
    height: 64,
    borderRadius: "50%",
    backgroundColor: colors.background,
  };
}

export function getDPadArrowStyles(
  direction: "up" | "down" | "left" | "right",
): CSSProperties {
  const positionMap: Record<
    "up" | "down" | "left" | "right",
    { top: number; left: number; rotate?: string }
  > = {
    up: { top: 18, left: 89 },
    down: { top: 160, left: 89, rotate: "180deg" },
    left: { top: 89, left: 24, rotate: "-90deg" },
    right: { top: 89, left: 153, rotate: "90deg" },
  };

  const position = positionMap[direction];

  return {
    ...buttonReset,
    position: "absolute",
    width: 42,
    height: 42,
    top: position.top,
    left: position.left,
    borderRadius: "50%",
    background: "transparent",
    transform: position.rotate ? `rotate(${position.rotate})` : undefined,
  };
}

export function getDPadArrowIconStyles(): CSSProperties {
  return {
    display: "block",
    width: "100%",
    height: "100%",
    objectFit: "contain",
  };
}
