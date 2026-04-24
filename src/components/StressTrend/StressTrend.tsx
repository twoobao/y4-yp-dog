import type { CSSProperties } from "react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { colors } from "@/theme";
import { BehaviourTabSvg } from "@/components/BehaviourTrendCard/BehaviourTabSvg";
import { VideoWithPlaylistBlock } from "@/components/BehaviourTrendCard/VideoWithPlaylistBlock";
import { DatePill } from "@/components/DatePill";
import type { VideoPlaylistItem } from "@/components/VideoPlaylist";
import {
  getFolderTabButtonsRowStyles,
  getFolderTabHitTargetStyles,
  getFolderTabLayerStyles,
  getFolderTabStripStyles,
  getFolderTabSvgWrapStyles,
  getCardBodyPanelStyles,
  getMonthBodyStyles,
  getMonthViewIndicatorLabelStyles,
  getMonthViewIndicatorRowStyles,
  getRootStyles,
} from "@/components/BehaviourTrendCard/BehaviourTrendCard.styles";
import {
  getStressMonthAxisEntries,
  getStressPatternTimeline,
  getStressTimelineContentWidthPx,
  getStressVisibleYearFromScroll,
  STRESS_TIMELINE_PX_PER_DAY,
  type StressMonthAxisEntry,
  type StressTimelineRow,
} from "./stressTrendModel";
import {
  DEACTIVATED_TREND_OUTLINE_PATH_LENGTH,
  DEACTIVATED_TREND_OUTLINE_STROKE_DASHARRAY,
  getStressBarSegmentDayLabelStyles,
  getStressCalAxisTickLabelStyles,
  getStressTrendAxisRowStyles,
  getStressTrendHScrollTrackStyles,
  getStressTrendBarSegmentStyles,
  getStressTrendBaselineStyles,
  getStressTrendLegendRowStyles,
  getStressTrendLegendSwatchStyles,
  getStressTrendLegendTextStyles,
  getStressTrendRowsStackStyles,
  getStressTrendRowTrackStyles,
  STRESS_TREND_GAP_CHART_TO_LEGEND,
  STRESS_TREND_GAP_DATE_TO_CHART,
  STRESS_TREND_BAR_H,
} from "./StressTrend.styles";

/** One left folder cap (`BehaviourTabSvg` `week` geometry) + “Trend” label. */
const TREND_TAB_LEFT = 0;
const TREND_TAB_PAD = "4px 0 0 18px";
type DayPillItem = {
  id: string;
  dow: string;
  day: string;
};

function buildDayPills(now: Date, total = 14): DayPillItem[] {
  const pills: DayPillItem[] = [];
  for (let i = total - 1; i >= 0; i -= 1) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    pills.push({
      id: date.toISOString().slice(0, 10),
      dow: date.toLocaleDateString("en-US", { weekday: "short" }),
      day: String(date.getDate()),
    });
  }
  return pills;
}

const STRESS_DAY_ITEMS: readonly VideoPlaylistItem[] = [
  { title: "Stress minutes 18 min", detail: "Recovery time 7 min", time: "21:39" },
  { title: "Stress minutes 12 min", detail: "Recovery time 5 min", time: "18:44" },
  { title: "Stress minutes 9 min", detail: "Recovery time 4 min", time: "15:28" },
  { title: "Stress minutes 6 min", detail: "Recovery time 3 min", time: "11:22" },
  { title: "Stress minutes 4 min", detail: "Recovery time 2 min", time: "08:58" },
] as const;

const BARK_DAY_ITEMS: readonly VideoPlaylistItem[] = [
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "21:39" },
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "18:44" },
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "11:22" },
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "15:28" },
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "08:58" },
] as const;

function getStressTrendRoot(unfilledTabBed: boolean): CSSProperties {
  return {
    ...getRootStyles({ unfilledTabBed }),
    minHeight: "auto",
    alignItems: "stretch",
  };
}

const monthBodyScrollHost: CSSProperties = {
  ...getMonthBodyStyles(),
  paddingBottom: 10,
  width: "100%",
};

const chartWidthShell: CSSProperties = {
  width: "100%",
  maxWidth: "100%",
  boxSizing: "border-box",
};

const stressTrendDateRow: CSSProperties = {
  ...getMonthViewIndicatorRowStyles(),
  margin: 0,
  width: "100%",
};

const stressTrendChartBlock: CSSProperties = {
  ...chartWidthShell,
  marginTop: STRESS_TREND_GAP_DATE_TO_CHART,
};

const plotInset: CSSProperties = {
  paddingLeft: 16,
  paddingRight: 16,
  boxSizing: "border-box",
  width: "100%",
};

type PatternChartProps = {
  variant: "stress" | "bark";
  yearTitle: string;
  contentW: number;
  monthAxis: readonly StressMonthAxisEntry[];
  rows: readonly StressTimelineRow[];
  deactivatedKeys?: ReadonlySet<StressTimelineRow["key"]>;
  onBarTap?: (row: StressTimelineRow) => void;
};

function StressPatternChart({ variant, yearTitle, contentW, monthAxis, rows, deactivatedKeys, onBarTap }: PatternChartProps) {
  const stressTrendStack: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start" as const,
    width: contentW,
    minWidth: contentW,
    boxSizing: "border-box",
    flexShrink: 0,
  };

  const stressTrendLegend: CSSProperties = {
    ...getStressTrendLegendRowStyles(),
    marginTop: STRESS_TREND_GAP_CHART_TO_LEGEND,
    width: "100%",
  };

  return (
    <div style={stressTrendStack} data-figma-node="stress-timeline">
      <div style={stressTrendDateRow}>
        <p style={getMonthViewIndicatorLabelStyles()}>{yearTitle}</p>
      </div>

      <div style={stressTrendChartBlock}>
        <div style={plotInset}>
          <div style={getStressTrendRowsStackStyles()}>
            {rows.map((row) => {
              const deactivated = deactivatedKeys?.has(row.key) ?? false;
              return (
                <div
                  key={row.key}
                  style={getStressTrendRowTrackStyles()}
                  aria-label={`${row.key} ${row.daysLabel}`}
                >
                  <div
                    role="img"
                    onClick={onBarTap ? () => onBarTap(row) : undefined}
                    onKeyDown={
                      onBarTap
                        ? (event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              onBarTap(row);
                            }
                          }
                        : undefined
                    }
                    tabIndex={onBarTap ? 0 : undefined}
                    aria-label={`${row.key} ${row.daysLabel}`}
                    style={{
                      ...getStressTrendBarSegmentStyles(
                        row.start,
                        row.end,
                        deactivated ? colors.white : row.fill,
                      ),
                      border: "none",
                      cursor: onBarTap ? "pointer" : "default",
                    }}
                  >
                    {deactivated ? (
                      <svg
                        aria-hidden
                        viewBox={`0 0 100 ${STRESS_TREND_BAR_H}`}
                        preserveAspectRatio="none"
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          overflow: "visible",
                          pointerEvents: "none",
                        }}
                      >
                        <rect
                          x={0.5}
                          y={0.5}
                          width={99}
                          height={STRESS_TREND_BAR_H - 1}
                          rx={(STRESS_TREND_BAR_H - 1) / 2}
                          ry={(STRESS_TREND_BAR_H - 1) / 2}
                          pathLength={DEACTIVATED_TREND_OUTLINE_PATH_LENGTH}
                          fill="none"
                          stroke={colors.textHierarchy4}
                          strokeWidth={1}
                          strokeDasharray={DEACTIVATED_TREND_OUTLINE_STROKE_DASHARRAY}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          vectorEffect="nonScalingStroke"
                        />
                      </svg>
                    ) : null}
                    <span style={{ ...getStressBarSegmentDayLabelStyles(), zIndex: 1 }}>
                      {row.daysLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <hr style={getStressTrendBaselineStyles()} />
          <div style={getStressTrendAxisRowStyles()}>
            {monthAxis.map((entry) => (
              <p
                key={entry.key}
                style={getStressCalAxisTickLabelStyles(entry.t, entry.isFirst, entry.isLast)}
              >
                {entry.label}
              </p>
            ))}
          </div>
        </div>
      </div>

      {variant === "stress" ? (
        <div style={stressTrendLegend}>
          <p style={getStressTrendLegendTextStyles()}>Improving</p>
          <div style={getStressTrendLegendSwatchStyles(colors.safeGreen)} aria-hidden />
          <div style={getStressTrendLegendSwatchStyles(colors.mildEmergency)} aria-hidden />
          <div style={getStressTrendLegendSwatchStyles(colors.emergencyRed)} aria-hidden />
          <p style={getStressTrendLegendTextStyles()}>Deteriorating</p>
        </div>
      ) : null}
    </div>
  );
}

export type StressTrendProps = {
  variant?: "stress" | "bark";
  deactivatedKeys?: readonly StressTimelineRow["key"][];
  onBarTap?: (row: StressTimelineRow) => void;
  dayView?: ReactNode;
  showTabs?: boolean;
  now?: Date;
  /** Match behaviour card: transparent behind folder tab, white body only. */
  unfilledTabBed?: boolean;
  className?: string;
  style?: CSSProperties;
};

/**
 * Stress trend: full month axis; header shows **calendar year only** (e.g. `2025` → `2026`) from scroll.
 * Defaults to the **latest** end of the timeline (scroll aligned to `now`).
 */
export function Trend({
  variant = "stress",
  deactivatedKeys,
  onBarTap,
  dayView,
  showTabs = true,
  now: nowProp,
  unfilledTabBed = false,
  className,
  style,
}: StressTrendProps) {
  const [activeTab, setActiveTab] = useState<"week" | "day">("week");
  const [defaultNow] = useState(() => new Date());
  const now = nowProp ?? defaultNow;
  const dayPills = useMemo(() => buildDayPills(now, 14), [now]);
  const [selectedDayId, setSelectedDayId] = useState<string>(() => dayPills[dayPills.length - 1]!.id);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const dayRowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedDayId(dayPills[dayPills.length - 1]!.id);
  }, [dayPills]);

  useLayoutEffect(() => {
    const el = dayRowRef.current;
    if (!el) {
      return;
    }
    el.scrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
  }, [dayPills, activeTab]);

  const { origin, end, rows: baseRows } = useMemo(() => getStressPatternTimeline(now), [now]);
  const rows = useMemo(() => baseRows, [baseRows]);
  const deactivatedSet = useMemo(() => new Set(deactivatedKeys ?? []), [deactivatedKeys]);
  const contentW = useMemo(() => getStressTimelineContentWidthPx(end), [end]);
  const monthAxis = useMemo(() => getStressMonthAxisEntries(origin, end), [origin, end]);

  const [visibleYear, setVisibleYear] = useState(() => end.getFullYear());

  const updateVisibleYear = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    const centerPx = el.scrollLeft + el.clientWidth / 2;
    setVisibleYear(
      getStressVisibleYearFromScroll(
        centerPx,
        origin,
        end,
        STRESS_TIMELINE_PX_PER_DAY,
      ),
    );
  }, [origin, end]);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    }
    updateVisibleYear();
  }, [updateVisibleYear, contentW, origin, end]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    const ro = new ResizeObserver(() => updateVisibleYear());
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateVisibleYear]);

  const root: CSSProperties = { ...getStressTrendRoot(unfilledTabBed), ...style };
  const yearTitle = String(visibleYear);

  const monthScroll = (
    <div style={monthBodyScrollHost}>
      <div
        ref={scrollRef}
        className="month-h-scroll"
        style={getStressTrendHScrollTrackStyles()}
        role="region"
        aria-label="Stress trend timeline"
        onScroll={updateVisibleYear}
      >
        <StressPatternChart
          variant={variant}
          yearTitle={yearTitle}
          contentW={contentW}
          monthAxis={monthAxis}
          rows={rows}
          deactivatedKeys={deactivatedSet}
          onBarTap={onBarTap}
        />
      </div>
    </div>
  );

  const trendBody = unfilledTabBed ? <div style={getCardBodyPanelStyles()}>{monthScroll}</div> : monthScroll;
  const defaultDayView = (
    <div
      style={{
        width: "100%",
        backgroundColor: colors.white,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        paddingBottom: 12,
        boxSizing: "border-box",
      }}
    >
      <div style={{ width: "100%", backgroundColor: colors.white, paddingTop: 8, paddingBottom: 4 }}>
        <div
          ref={dayRowRef}
          style={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            maxWidth: 355,
            paddingLeft: 8,
            paddingRight: 8,
            margin: "0 auto",
            boxSizing: "border-box",
            overflowX: "auto",
            overflowY: "hidden",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              width: "max-content",
              paddingBottom: 2,
            }}
          >
          {dayPills.map((d) => {
            const selected = d.id === selectedDayId;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDayId(d.id)}
                style={{
                  border: "none",
                  background: "transparent",
                  padding: 0,
                  boxSizing: "border-box",
                  cursor: "pointer",
                }}
              >
                <DatePill
                  variant={selected ? "today" : "notToday"}
                  dayLabel={d.dow}
                  dateLabel={d.day}
                />
              </button>
            );
          })}
          </div>
        </div>
      </div>
      <div
        style={{
          width: "100%",
          maxWidth: 355,
          margin: "20px auto 0",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <VideoWithPlaylistBlock
          title={variant === "bark" ? "Bark clips" : "Stress clips"}
          clipVariant={variant === "bark" ? "bark" : "stress"}
          items={variant === "bark" ? BARK_DAY_ITEMS : STRESS_DAY_ITEMS}
          highlightStyle={{ width: 355, height: 200, aspectRatio: "355 / 200", marginInline: "auto" }}
        />
      </div>
    </div>
  );
  const dayBody = (
    <div style={{ width: "100%", paddingTop: 20, boxSizing: "border-box" }}>
      {dayView ?? defaultDayView}
    </div>
  );

  if (!showTabs) {
    return (
      <article
        className={className}
        data-figma-node="552-2211"
        data-component="StressTrend"
        style={root}
      >
        {trendBody}
      </article>
    );
  }

  return (
    <article
      className={className}
      data-figma-node="552-2211"
      data-component="StressTrend"
      style={root}
    >
      <div style={getFolderTabStripStyles()} role="tablist" aria-label="Stress trend">
        <span style={getFolderTabLayerStyles(activeTab === "week" ? 4 : 3)}>
          <span style={getFolderTabSvgWrapStyles()}>
            <BehaviourTabSvg
              variant="week"
              fill={activeTab === "week" ? colors.brandRegularYellow : colors.emergencyRed}
            />
          </span>
        </span>
        <span style={getFolderTabLayerStyles(activeTab === "day" ? 4 : 3)}>
          <span style={getFolderTabSvgWrapStyles()}>
            <BehaviourTabSvg
              variant="day"
              fill={activeTab === "day" ? colors.brandRegularYellow : colors.emergencyRed}
            />
          </span>
        </span>
        <div style={getFolderTabButtonsRowStyles()}>
          <button
            type="button"
            style={
              {
                ...getFolderTabHitTargetStyles(false, activeTab === "week", TREND_TAB_LEFT, TREND_TAB_PAD),
              } as CSSProperties
            }
            role="tab"
            aria-selected={activeTab === "week"}
            onClick={() => setActiveTab("week")}
          >
            Trend
          </button>
          <button
            type="button"
            style={
              {
                ...getFolderTabHitTargetStyles(false, activeTab === "day", 79, "4px 0 0 10px"),
              } as CSSProperties
            }
            role="tab"
            aria-selected={activeTab === "day"}
            onClick={() => setActiveTab("day")}
          >
            Day
          </button>
        </div>
      </div>
      {activeTab === "week" ? trendBody : dayBody}
    </article>
  );
}

/** Back-compat export alias. */
export const StressTrend = Trend;
