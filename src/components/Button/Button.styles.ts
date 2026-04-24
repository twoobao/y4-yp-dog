import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

/** Shared reset for native `<button>` usage */
export const buttonReset: CSSProperties = {
  appearance: "none",
  WebkitAppearance: "none",
  margin: 0,
  border: "none",
  cursor: "pointer",
  font: "inherit",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
};

const iconOnBrand: CSSProperties = {
  display: "block",
  filter: "brightness(0) invert(1)",
  objectFit: "contain",
};

export function getIconCircleContainerStyles(
  tone: "primary" | "danger",
): CSSProperties {
  return {
    ...buttonReset,
    position: "relative",
    width: 64,
    height: 64,
    padding: 0,
    borderRadius: "50%",
    backgroundColor:
      tone === "primary" ? colors.brandRegularYellow : colors.emergencyRed,
    flexShrink: 0,
  };
}

export function getIconCircleGlyphStyles(
  size: number,
  useOnBrandFilter = true,
): CSSProperties {
  return {
    ...(useOnBrandFilter ? iconOnBrand : {}),
    width: size,
    height: size,
  };
}

/** Figma “muliple button” — capsule with three mic icons */
export function getIconCapsuleContainerStyles(): CSSProperties {
  return {
    ...buttonReset,
    height: 44,
    minWidth: 171,
    padding: "10px 16px",
    borderRadius: 36,
    backgroundColor: colors.brandRegularYellow,
    gap: 0,
    justifyContent: "space-between",
  };
}

export function getIconCapsuleGlyphStyles(): CSSProperties {
  return {
    ...iconOnBrand,
    width: 24,
    height: 24,
  };
}

export type PillTextVariant =
  | "add"
  | "alertOutline"
  | "alertOutlineSm"
  | "alertDanger"
  | "alertLight"
  | "alertAlbumTitle"
  | "dropdownButton";

export function getPillTextContainerStyles(
  variant: PillTextVariant,
): CSSProperties {
  const base: CSSProperties = {
    ...buttonReset,
    borderRadius: 9999,
    padding: "2px 16px",
    whiteSpace: "nowrap",
    lineHeight: lineHeight.body,
    width: "fit-content",
  };

  switch (variant) {
    case "add":
      return {
        ...base,
        backgroundColor: colors.brandRegularYellow,
        border: "none",
      };
    case "alertDanger":
      return {
        ...base,
        backgroundColor: colors.emergencyRed,
        border: "none",
      };
    case "alertOutline":
      return {
        ...base,
        backgroundColor: colors.white,
        border: `1px solid ${colors.textHierarchy4}`,
      };
    case "alertOutlineSm":
      return {
        ...base,
        backgroundColor: colors.white,
        border: `1px solid ${colors.textHierarchy4}`,
        justifyContent: "flex-start",
      };
    case "alertLight":
      return {
        ...base,
        backgroundColor: colors.white,
        border: `1px solid ${colors.textHierarchy4}`,
      };
    case "alertAlbumTitle":
      return {
        ...base,
        backgroundColor: colors.white,
        border: `1px solid ${colors.textHierarchy4}`,
        justifyContent: "flex-start",
        width: "100%",
        whiteSpace: "normal",
        padding: "8px 16px",
        borderRadius: 20,
        textAlign: "left",
      };
    case "dropdownButton":
      return {
        ...base,
        backgroundColor: colors.white,
        border: `1px solid ${colors.textHierarchy4}`,
        padding: "2px 10px 2px 16px",
        borderRadius: 20,
        gap: 10,
      };
    default:
      return base;
  }
}

export function getPillTextLabelStyles(variant: PillTextVariant): CSSProperties {
  const body: CSSProperties = {
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.regular,
    fontSize: fontSize.body,
    margin: 0,
  };

  switch (variant) {
    case "add":
    case "alertDanger":
      return {
        ...body,
        color: colors.textOnBrand,
      };
    case "alertOutline":
    case "alertOutlineSm":
    case "alertLight":
      return {
        ...body,
        fontSize:
          variant === "alertOutlineSm" ? fontSize.subbody : fontSize.body,
        color: variant === "alertLight" ? colors.textHierarchy4 : colors.textHierarchy3,
      };
    case "alertAlbumTitle":
      return {
        ...body,
        fontSize: fontSize.subheading,
        fontWeight: fontWeight.medium,
        color: colors.textHierarchy3,
        textAlign: "left",
        width: "100%",
      };
    case "dropdownButton":
      return {
        ...body,
        color: colors.textHierarchy3,
      };
    default:
      return body;
  }
}

export function getPillTextTrailingIconWrapStyles(
  variant: PillTextVariant,
): CSSProperties {
  if (variant !== "dropdownButton") {
    return {
      display: "none",
    };
  }

  return {
    width: 24,
    height: 24,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    flexShrink: 0,
  };
}

export function getPillTextTrailingIconStyles(
  variant: PillTextVariant,
): CSSProperties {
  if (variant !== "dropdownButton") {
    return {
      display: "none",
    };
  }

  return {
    width: 20,
    height: 20,
    display: "block",
    objectFit: "contain",
  };
}

/** Figma node 301:220 — gallery count chip */
export function getGalleryTagContainerStyles(): CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    padding: "2px 16px",
    backgroundColor: colors.textHierarchy3,
    whiteSpace: "nowrap",
    lineHeight: lineHeight.subbody,
    width: "fit-content",
  };
}

export function getGalleryTagLabelStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.regular,
    fontSize: fontSize.subbody,
    color: colors.background,
  };
}
