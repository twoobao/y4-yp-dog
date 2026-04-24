import type { CSSProperties, ReactNode } from "react";
import { GLANCE_BARK, GLANCE_PAW, GLANCE_STRESS } from "./figmaGlanceAssets";

const imgFill: CSSProperties = {
  position: "absolute",
  display: "block",
  maxWidth: "none",
  width: "100%",
  height: "100%",
  objectFit: "contain" as const,
  pointerEvents: "none" as const,
};

function IconShell({
  size,
  children,
  ariaLabel,
}: {
  size: 36 | 48;
  children: ReactNode;
  ariaLabel: string;
}) {
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        flexShrink: 0,
        overflow: "hidden",
      }}
      role="img"
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
}

const centeredIconWrap: CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

/**
 * Stress tile — `svg icon/Property 1=stress.svg`.
 */
export function GlanceStressIcon({ size = 36 as 36 | 48 }: { size?: 36 | 48 }) {
  return (
    <IconShell size={size} ariaLabel="Stress alert">
      <div style={centeredIconWrap}>
        <img src={GLANCE_STRESS} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
      </div>
    </IconShell>
  );
}

export function GlanceBarkIcon({ size = 48 as 36 | 48 }: { size?: 36 | 48 }) {
  return (
    <IconShell size={size} ariaLabel="Bark">
      <div
        style={{
          position: "absolute",
          top: "8.33%",
          right: "16.88%",
          bottom: "8.33%",
          left: "16.67%",
        }}
      >
        <img src={GLANCE_BARK} alt="" style={{ ...imgFill, inset: 0 }} />
      </div>
    </IconShell>
  );
}

export function GlancePawIcon({ size = 48 as 36 | 48 }: { size?: 36 | 48 }) {
  return (
    <IconShell size={size} ariaLabel="Paw print">
      <div
        style={{
          position: "absolute",
          top: "13.02%",
          right: "8.33%",
          bottom: "7.81%",
          left: "8.33%",
        }}
      >
        <img src={GLANCE_PAW} alt="" style={{ ...imgFill, inset: 0 }} />
      </div>
    </IconShell>
  );
}
