import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import { GlanceBarkIcon, GlancePawIcon, GlanceStressIcon } from "./GlanceIcons";

const W = 96;
const H = 128;
const RADIUS = 20;

export type AnalyticsGlanceVariant =
  | "stressAlert"
  | "abnormalBark"
  | "abnormalBehaviour"
  | "looksGood";

const COPY: Record<AnalyticsGlanceVariant, string> = {
  stressAlert: "Increase stress alert",
  abnormalBark: "Abnormal bark found",
  abnormalBehaviour: "Abnormal behaviour",
  looksGood: "Looks good!",
};

export type AnalyticsGlanceProps = {
  variant?: AnalyticsGlanceVariant;
  /** @default false */
  interactive?: boolean;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
};

/**
 * Figma 542:1165 — compact analytics status tile (96×128, 20 radius).
 * Orange = alert; white = positive.
 */
export function AnalyticsGlance({
  variant = "stressAlert",
  interactive = false,
  onClick,
  className,
  style,
}: AnalyticsGlanceProps) {
  const isAlert = variant !== "looksGood";
  const label = COPY[variant];

  const root: CSSProperties = {
    width: W,
    height: H,
    borderRadius: RADIUS,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px 0",
    ...(isAlert
      ? {
          backgroundColor: colors.emergencyRed,
          justifyContent: "space-between",
        }
      : {
          backgroundColor: colors.white,
          gap: 20,
        }),
    cursor: interactive || onClick ? "pointer" : "default",
    border: "none",
    textAlign: "center",
    ...style,
  };

  const textWrap: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "4px 8px 0 8px",
    width: "100%",
    boxSizing: "border-box",
  };

  const text: CSSProperties = {
    margin: 0,
    width: "100%",
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subbody,
    lineHeight: lineHeight.subbody,
    fontWeight: fontWeight.regular,
    color: isAlert ? colors.textOnBrand : colors.textHierarchy3,
  };

  const icon =
    variant === "abnormalBark" ? (
      <GlanceBarkIcon size={48} />
    ) : variant === "abnormalBehaviour" ? (
      <GlancePawIcon size={48} />
    ) : (
      <GlanceStressIcon size={36} />
    );

  const inner = (
    <>
      {icon}
      <div style={textWrap}>
        <p style={text}>{label}</p>
      </div>
    </>
  );

  if (interactive || onClick) {
    return (
      <button
        type="button"
        className={className}
        style={{
          ...root,
          font: "inherit",
          WebkitAppearance: "none",
          appearance: "none",
        }}
        onClick={onClick}
        aria-label={label}
      >
        {inner}
      </button>
    );
  }

  return (
    <div className={className} style={root} data-figma-node="542-1165">
      {inner}
    </div>
  );
}
