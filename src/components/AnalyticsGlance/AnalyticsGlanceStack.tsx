import type { CSSProperties } from "react";
import { AnalyticsGlance, type AnalyticsGlanceVariant } from "./AnalyticsGlance";

const defaultOrder: AnalyticsGlanceVariant[] = [
  "stressAlert",
  "abnormalBark",
  "abnormalBehaviour",
  "looksGood",
];

export type AnalyticsGlanceStackProps = {
  /** @default Figma 542:1165 order */
  order?: readonly AnalyticsGlanceVariant[];
  gap?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Figma 542:1165 — vertical column of four glance tiles on a dark background.
 */
export function AnalyticsGlanceStack({
  order = defaultOrder,
  gap = 8,
  className,
  style,
}: AnalyticsGlanceStackProps) {
  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap,
        ...style,
      }}
    >
      {order.map((v, i) => (
        <AnalyticsGlance key={`${v}-${i}`} variant={v} />
      ))}
    </div>
  );
}
