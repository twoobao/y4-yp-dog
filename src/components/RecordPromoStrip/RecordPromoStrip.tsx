import type { CSSProperties } from "react";
import { getRecordPromoStripStyles, getRecordPromoTextBlockStyles, getRecordPromoTitleStyles, getRecordPromoSubtitleStyles, getRecordPromoChevronBoxStyles, getRecordPromoChevronStyles } from "./RecordPromoStrip.styles";
import chevronUrl from "../../../svg icon/Property 1=chevron_forward_48dp_C9CBE0_FILL0_wght700_GRAD0_opsz48 1.svg?url";

export type RecordPromoStripProps = {
  /** @default "Record" */
  title?: string;
  /** @default "Everything you need!" */
  subtitle?: string;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
};

/**
 * Figma 561:2803 — yellow 128pt promo row above bottom nav (Analytics).
 */
export function RecordPromoStrip({ title, subtitle, onClick, className, style }: RecordPromoStripProps) {
  const interactive = typeof onClick === "function";
  const t = title ?? "Record";
  const s = subtitle ?? "Everything you need!";
  const base = { ...getRecordPromoStripStyles(interactive), ...style } as const;

  if (interactive) {
    return (
      <button
        type="button"
        className={className}
        data-figma-node="561-2803"
        style={{ ...base, font: "inherit", textAlign: "left", border: "none" }}
        onClick={onClick}
      >
        <div style={getRecordPromoTextBlockStyles()}>
          <p style={getRecordPromoTitleStyles()}>{t}</p>
          <p style={getRecordPromoSubtitleStyles()}>{s}</p>
        </div>
        <div style={getRecordPromoChevronBoxStyles()} aria-hidden>
          <img src={chevronUrl} alt="" style={getRecordPromoChevronStyles()} />
        </div>
      </button>
    );
  }

  return (
    <div className={className} data-figma-node="561-2803" style={base}>
      <div style={getRecordPromoTextBlockStyles()}>
        <p style={getRecordPromoTitleStyles()}>{t}</p>
        <p style={getRecordPromoSubtitleStyles()}>{s}</p>
      </div>
      <div style={getRecordPromoChevronBoxStyles()} aria-hidden>
        <img src={chevronUrl} alt="" style={getRecordPromoChevronStyles()} />
      </div>
    </div>
  );
}
