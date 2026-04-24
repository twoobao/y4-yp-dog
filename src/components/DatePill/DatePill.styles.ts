import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, lineHeight } from "@/theme";

export type DatePillVariant = "notToday" | "today" | "miniDate" | "miniDateActive";

export function getDatePillContainerStyles(variant: DatePillVariant): CSSProperties {
  if (variant === "miniDate" || variant === "miniDateActive") {
    return {
      borderRadius: 20,
      padding: "4px 10px",
      width: 28,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxSizing: "border-box",
    };
  }

  return {
    borderRadius: 20,
    backgroundColor: colors.white,
    border: `1px solid ${colors.textHierarchy4}`,
    width: 77,
    height: 56,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 10px",
    boxSizing: "border-box",
  };
}

export function getDatePillDayStyles(variant: DatePillVariant): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: 400,
    lineHeight:
      variant === "notToday" || variant === "today"
        ? lineHeight.body
        : lineHeight.subbody,
    fontSize: variant === "notToday" || variant === "today" ? fontSize.body : fontSize.subbody,
    color:
      variant === "today"
        ? colors.brandSelectedYellow
        : variant === "miniDateActive"
          ? colors.brandRegularYellow
          : variant === "notToday"
            ? colors.textHierarchy2
            : colors.textHierarchy3,
  };
}

export function getDatePillDateStyles(variant: DatePillVariant): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: 400,
    lineHeight: lineHeight.body,
    fontSize: fontSize.body,
    color: variant === "today" ? colors.brandSelectedYellow : colors.textHierarchy2,
  };
}
