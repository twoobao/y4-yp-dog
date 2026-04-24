import type { CSSProperties, HTMLAttributes } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import warningUrl from "../../../svg icon/Property 1=warning_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";

const ICON = 48;
const MAX_WIDTH = 354;
const RADIUS = 20;
const GAP = 20;

export type AlertMessageProps = {
  message: string;
  className?: string;
  style?: CSSProperties;
} & Omit<HTMLAttributes<HTMLDivElement>, "children" | "style">;

/**
 * Figma 608:2876 — inline alert banner (warning icon + body copy on emergency red).
 */
export function AlertMessage({ message, className, style, ...rest }: AlertMessageProps) {
  const root: CSSProperties = {
    boxSizing: "border-box",
    width: "100%",
    maxWidth: MAX_WIDTH,
    minHeight: 68,
    borderRadius: RADIUS,
    backgroundColor: colors.emergencyRed,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: GAP,
    padding: "10px 16px",
    ...style,
  };

  const iconWrap: CSSProperties = {
    width: ICON,
    height: ICON,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  };

  const text: CSSProperties = {
    margin: 0,
    flex: 1,
    minWidth: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
    color: colors.textOnBrand,
  };

  return (
    <div className={className} style={root} role="status" {...rest}>
      <div style={iconWrap} aria-hidden>
        <img src={warningUrl} alt="" width={ICON} height={ICON} draggable={false} />
      </div>
      <p style={text}>{message}</p>
    </div>
  );
}
