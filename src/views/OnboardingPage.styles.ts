import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

const W = 390;
const H = 844;
const PAD = 20;
const GAP = 16;

const buttonReset: CSSProperties = {
  appearance: "none",
  WebkitAppearance: "none",
  margin: 0,
  cursor: "pointer",
  font: "inherit",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
};

export function getOnboardingRootStyles(): CSSProperties {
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

export function getOnboardingFrameStyles(): CSSProperties {
  return {
    width: W,
    height: H,
    backgroundColor: colors.background,
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    boxSizing: "border-box",
    border: `1px solid ${colors.black}`,
  };
}

export function getOnboardingScrollStyles(): CSSProperties {
  return {
    flex: 1,
    minHeight: 0,
    overflowX: "hidden",
    overflowY: "auto",
    WebkitOverflowScrolling: "touch",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
  };
}

export function getOnboardingContentStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    paddingLeft: PAD,
    paddingRight: PAD,
    paddingTop: 70,
    paddingBottom: 40,
    boxSizing: "border-box",
  };
}

export function getOnboardingProgressRowStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 28,
  };
}

export function getOnboardingProgressDotStyles(active: boolean): CSSProperties {
  return {
    width: active ? 10 : 8,
    height: active ? 10 : 8,
    borderRadius: "50%",
    backgroundColor: active ? colors.brandRegularYellow : colors.textHierarchy4,
    flexShrink: 0,
  };
}

export function getOnboardingTitleStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.bold,
    fontSize: fontSize.subheading,
    lineHeight: lineHeight.subheading,
    color: colors.textHierarchy1,
    textAlign: "center" as const,
  };
}

export function getOnboardingLeadStyles(): CSSProperties {
  return {
    margin: 0,
    marginTop: 12,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.regular,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    color: colors.textHierarchy3,
    textAlign: "center" as const,
  };
}

export function getOnboardingFieldLabelStyles(): CSSProperties {
  return {
    margin: 0,
    marginBottom: 8,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.regular,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy3,
    alignSelf: "flex-start",
  };
}

/** Matches CreateAlbumCard album field — white tray input. */
export function getOnboardingTextInputStyles(): CSSProperties {
  return {
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: colors.white,
    border: `1px solid ${colors.textHierarchy4}`,
    borderRadius: 20,
    padding: "12px 16px",
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
    fontSize: fontSize.subheading,
    lineHeight: lineHeight.subheading,
    color: colors.textHierarchy2,
    outline: "none",
  };
}

export function getOnboardingActionsStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: GAP,
    marginTop: "auto",
    paddingTop: 32,
  };
}

export function getOnboardingActionsRowStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: GAP,
    flexWrap: "wrap",
  };
}

export function getOnboardingListStyles(): CSSProperties {
  return {
    margin: "20px 0 0",
    padding: "0 0 0 20px",
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    color: colors.textHierarchy3,
    textAlign: "left" as const,
  };
}

/** Full-height column inside the scroll region (tabbed setup). */
export function getOnboardingContentColumnStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    minHeight: "100%",
    boxSizing: "border-box",
  };
}

const FOLDER_TAB_R = 12;
const FOLDER_BODY_R = 14;

/** Folder container: tabs row + shared sheet body (phone-width setup). */
export function getOnboardingFolderWrapStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    minHeight: 0,
    marginTop: 16,
    width: "100%",
  };
}

/** Folder tabs — aligned to bottom so they “hook” onto the sheet below. */
export function getOnboardingFolderTabRowStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
    flexShrink: 0,
    overflowX: "auto",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
    paddingLeft: 2,
    paddingRight: 2,
    WebkitOverflowScrolling: "touch",
  };
}

export function getOnboardingFolderTabStyles(active: boolean): CSSProperties {
  return {
    ...buttonReset,
    position: "relative",
    flexShrink: 0,
    padding: active ? "10px 12px 11px" : "8px 12px 9px",
    borderRadius: `${FOLDER_TAB_R}px ${FOLDER_TAB_R}px 0 0`,
    fontFamily: fontFamily.sans,
    fontWeight: active ? fontWeight.bold : fontWeight.medium,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    whiteSpace: "nowrap",
    border: `1px solid ${colors.textHierarchy4}`,
    borderBottom: active ? `1px solid ${colors.white}` : `1px solid ${colors.textHierarchy4}`,
    marginBottom: active ? -1 : 0,
    zIndex: active ? 2 : 0,
    backgroundColor: active ? colors.white : colors.textHierarchy5,
    color: active ? colors.textHierarchy1 : colors.textHierarchy3,
    boxShadow: active ? `inset 0 3px 0 0 ${colors.brandRegularYellow}` : "none",
  };
}

/** Main folder “sheet” — all tab panels render inside this body. */
export function getOnboardingFolderBodyStyles(): CSSProperties {
  return {
    flex: 1,
    minHeight: 0,
    overflowX: "hidden",
    overflowY: "auto",
    WebkitOverflowScrolling: "touch",
    backgroundColor: colors.white,
    border: `1px solid ${colors.textHierarchy4}`,
    borderRadius: `0 ${FOLDER_BODY_R}px ${FOLDER_BODY_R}px ${FOLDER_BODY_R}px`,
    padding: "16px 14px 18px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
  };
}

export function getOnboardingFieldStackStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: 16,
    width: "100%",
  };
}

/** Native selects — same tray language as text inputs. */
export function getOnboardingSelectStyles(): CSSProperties {
  return {
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: colors.white,
    border: `1px solid ${colors.textHierarchy4}`,
    borderRadius: 20,
    padding: "12px 16px",
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
    fontSize: fontSize.subheading,
    lineHeight: lineHeight.subheading,
    color: colors.textHierarchy2,
    outline: "none",
    cursor: "pointer",
  };
}

export function getOnboardingCheckboxRowStyles(): CSSProperties {
  return {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    cursor: "pointer",
    userSelect: "none",
  };
}

export function getOnboardingCheckboxStyles(): CSSProperties {
  return {
    width: 22,
    height: 22,
    marginTop: 2,
    flexShrink: 0,
    accentColor: colors.brandSelectedYellow,
    cursor: "pointer",
  };
}

export function getOnboardingCheckboxLabelStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.regular,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    color: colors.textHierarchy2,
  };
}

export function getOnboardingHelperTextStyles(): CSSProperties {
  return {
    margin: 0,
    marginTop: 8,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.regular,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    color: colors.textHierarchy4,
  };
}
