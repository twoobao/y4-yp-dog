import { useEffect, useMemo, useState } from "react";
import { colors } from "@/theme";
import { getDayXAxisItems, G_LEFT, G_RIGHT, hourToX } from "./dayAxisModel";
import {
  getDayChartShellStyles,
  getDaySectionTitleStyles,
  getDayViewRootStyles,
  getDayXLabelStyles,
  getDayYLabelRowStyles,
  getDayYLabelTextStyles,
} from "./BehaviourTrendCard.styles";

/** Demake-up: 0–1 “activeness” per hour (0–24) with an early peak for the Figma-style dot. */
const HOURLY_ACT: number[] = [
  0.22, 0.32, 0.96, 0.9, 0.46, 0.4, 0.36, 0.5, 0.56, 0.5, 0.44, 0.4, 0.46, 0.6, 0.52, 0.42, 0.36, 0.32, 0.28, 0.3, 0.32, 0.3, 0.27, 0.25, 0.22,
];

const G_TOP = 40;
const G_BOTTOM = 140;
const G_H = G_BOTTOM - G_TOP;

function valueToY(v: number): number {
  const t = Math.min(1, Math.max(0, v));
  return G_BOTTOM - t * G_H;
}

function firstPeakIndex(): number {
  let best = 1;
  for (let i = 1; i < HOURLY_ACT.length - 1; i += 1) {
    if (HOURLY_ACT[i] > HOURLY_ACT[i - 1] && HOURLY_ACT[i] > HOURLY_ACT[i + 1] && i < 8) {
      if (HOURLY_ACT[i] > HOURLY_ACT[best]) {
        best = i;
      }
    }
  }
  if (best === 1) {
    for (let i = 1; i < 8; i += 1) {
      if (HOURLY_ACT[i] > HOURLY_ACT[best]) {
        best = i;
      }
    }
  }
  return best;
}

const PEAK = firstPeakIndex();

const DASH_YS = [G_TOP, G_TOP + G_H * 0.5];

/**
 * Polyline for hours 0..floor(nowH), then horizontally to the current moment (no line past the “now” line).
 */
function buildActivenessLinePoints(nowH: number): string {
  if (nowH < 0) {
    return "";
  }
  const endHour = Math.min(23, Math.floor(nowH + 1e-9));
  const pts: string[] = [];
  for (let h = 0; h <= endHour; h += 1) {
    const x = hourToX(h);
    const y = valueToY(HOURLY_ACT[h]);
    pts.push(`${x},${y}`);
  }
  const fractionIntoNext = nowH - endHour;
  if (fractionIntoNext > 1e-4) {
    const xNow = hourToX(nowH);
    const y = valueToY(HOURLY_ACT[endHour]);
    pts.push(`${xNow},${y}`);
  } else if (pts.length === 1) {
    // Valid SVG polyline needs ≥2 points; first instant of the day: degenerate segment.
    pts.push(pts[0]);
  }
  return pts.join(" ");
}

const CLOCK_TICK_MS = 30_000;

function useCurrentTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => {
      setNow(new Date());
    }, CLOCK_TICK_MS);
    return () => clearInterval(t);
  }, []);
  return now;
}

/** Figma 393:1706 — content only (no folder tab or duplicate sub-tabs). */
export function BehaviourDayView() {
  const now = useCurrentTime();
  const { sixTicks } = getDayXAxisItems(now);
  const nowH = now.getHours() + (now.getMinutes() + now.getSeconds() / 60) / 60;
  const nowLineX = hourToX(nowH);

  const linePoints = useMemo(() => buildActivenessLinePoints(nowH), [nowH]);
  const showPeak = PEAK < nowH - 1e-9;
  const peakCX = hourToX(PEAK);
  const peakCY = valueToY(HOURLY_ACT[PEAK]);

  return (
    <div style={getDayViewRootStyles()}>
      <h2 style={getDaySectionTitleStyles()}>Active level in the day</h2>

      <div style={getDayChartShellStyles()}>
        <div style={getDayYLabelRowStyles(27, 25)} aria-label="High activity">
          <p style={getDayYLabelTextStyles()}>Excited</p>
          <p style={getDayYLabelTextStyles()}>140 BPM</p>
        </div>
        <div style={getDayYLabelRowStyles(27, 73)} aria-label="Low activity">
          <p style={getDayYLabelTextStyles()}>Calm</p>
          <p style={getDayYLabelTextStyles()}>95 BPM</p>
        </div>

        <svg
          width={358}
          height={200}
          viewBox="0 0 358 200"
          style={{ position: "absolute", left: 0, top: 0, display: "block" }}
          aria-label="Activeness through the day"
        >
          {DASH_YS.map((y) => (
            <line
              key={`d-${y}`}
              x1={G_LEFT}
              y1={y}
              x2={G_RIGHT}
              y2={y}
              stroke={colors.textHierarchy4}
              strokeWidth={1}
              strokeDasharray="4 3"
            />
          ))}
          <line
            x1={G_LEFT}
            y1={G_BOTTOM}
            x2={G_RIGHT}
            y2={G_BOTTOM}
            stroke={colors.textHierarchy4}
            strokeWidth={1}
          />
          {linePoints ? (
            <polyline
              points={linePoints}
              fill="none"
              stroke={colors.textHierarchy3}
              strokeWidth={1.5}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ) : null}
          {showPeak ? (
            <g>
              <title>{`Peak around ${PEAK}:00 (demo)`}</title>
              <circle cx={peakCX} cy={peakCY} r={3.5} fill={colors.textHierarchy4} />
            </g>
          ) : null}
          <g>
            <title>{`Now — ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`}</title>
            <line
              x1={nowLineX}
              y1={G_TOP}
              x2={nowLineX}
              y2={G_BOTTOM}
              stroke={colors.brandSelectedYellow}
              strokeWidth={1.5}
              strokeOpacity={0.9}
            />
          </g>
        </svg>

        {sixTicks.map((t) => (
          <p key={`six-${t.h}`} style={getDayXLabelStyles(t.x)} aria-hidden>
            {t.text}
          </p>
        ))}
      </div>
    </div>
  );
}
