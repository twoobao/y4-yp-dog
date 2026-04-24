import type { CSSProperties } from "react";
import {
  BARK_HEADER_ICON,
  BEHAVIOUR_HEADER_ICON,
  STRESS_HEADER_ICON,
} from "./separatePageHeaderAssets";
import {
  getSeparatePageHeaderIconBoxStyles,
  getSeparatePageHeaderRootStyles,
  getSeparatePageHeaderSubStyles,
  getSeparatePageHeaderSubwrapStyles,
  getSeparatePageHeaderTextBlockStyles,
  getSeparatePageHeaderValueStyles,
} from "./SeparatePageHeader.styles";

const imgFill: CSSProperties = {
  position: "absolute",
  display: "block",
  maxWidth: "none",
  width: "100%",
  height: "100%",
  inset: 0,
};

function StressHeaderIcon() {
  return (
    <div
      style={getSeparatePageHeaderIconBoxStyles(true)}
      data-name="icons svg"
      data-figma-node="I556-2341"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          alt=""
          src={STRESS_HEADER_ICON}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>
    </div>
  );
}

function BarkOrBehaviourHeaderIcon({ variant }: { variant: "bark" | "behaviour" }) {
  const src = variant === "bark" ? BARK_HEADER_ICON : BEHAVIOUR_HEADER_ICON;
  const inset =
    variant === "bark"
      ? { top: "8.33%", right: "16.88%", bottom: "8.33%", left: "16.67%" }
      : { top: "13.02%", right: "8.33%", bottom: "7.81%", left: "8.33%" };
  return (
    <div style={getSeparatePageHeaderIconBoxStyles(true)} data-name="icons svg">
      <div style={{ position: "absolute", ...inset }}>
        <img alt="" src={src} style={imgFill} />
      </div>
    </div>
  );
}

export type SeparatePageHeaderVariant = "stress" | "bark" | "behaviour";

export type SeparatePageHeaderProps = {
  variant?: SeparatePageHeaderVariant;
  valueLabel?: string;
  sublabel?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Figma 553:2278 — separate page header: `358×128`, `emergencyRed`, icon + value + subcopy.
 */
export function SeparatePageHeader({
  variant = "stress",
  valueLabel = "80% ",
  sublabel = "more stressed than usual peak (10 min)",
  className,
  style,
}: SeparatePageHeaderProps) {
  const root: CSSProperties = { ...getSeparatePageHeaderRootStyles(), ...style };

  return (
    <div
      className={className}
      data-figma-node="553-2278"
      data-separate-header-variant={variant}
      id={
        variant === "behaviour"
          ? "node-556_2372"
          : variant === "bark"
            ? "node-556_2354"
            : "node-553_2277"
      }
      style={root}
    >
      {variant === "stress" ? (
        <StressHeaderIcon />
      ) : variant === "bark" ? (
        <BarkOrBehaviourHeaderIcon variant="bark" />
      ) : (
        <BarkOrBehaviourHeaderIcon variant="behaviour" />
      )}
      <div style={getSeparatePageHeaderTextBlockStyles()}>
        <p style={getSeparatePageHeaderValueStyles()}>{valueLabel}</p>
        <div style={getSeparatePageHeaderSubwrapStyles()}>
          <p style={getSeparatePageHeaderSubStyles()}>{sublabel}</p>
        </div>
      </div>
    </div>
  );
}
