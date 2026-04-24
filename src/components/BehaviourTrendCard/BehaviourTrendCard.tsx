import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState } from "react";
import { colors } from "@/theme";
import { Trend } from "@/components/StressTrend";
import type { StressTimelineRow } from "@/components/StressTrend";
import { BehaviourDayView } from "./BehaviourDayView";
import { BehaviourMonthView } from "./BehaviourMonthView";
import { VideoWithPlaylistBlock } from "./VideoWithPlaylistBlock";
import { BehaviourTabSvg } from "./BehaviourTabSvg";
import {
  getFolderTabLayerStyles,
  getFolderTabButtonsRowStyles,
  getFolderTabHitTargetStyles,
  getFolderTabStripStyles,
  getFolderTabSvgWrapStyles,
  getCardBodyPanelStyles,
  getRootStyles,
  getBehaviourDayPageColumnStyles,
} from "./BehaviourTrendCard.styles";

/** Figma node 385:1372 — “first tab on behaviour”. */
export type BehaviourTrendTab = "week" | "day" | "month";

/**
 * - **behavioural** — Week, Day, Month (month scroll + 3 folder caps).
 * - **analytics** — Week + Day only; no month tab in the folder strip.
 */
export type BehaviourPageVariant = "analytics" | "behavioural";

export type BehaviourTrendCardProps = {
  /**
   * `behavioural` = full 3 tabs (default). `analytics` = Week / Day only (no Month).
   * Prefer `BehaviourTrendCardAnalytics` / `BehaviourTrendCardBehavioural` for clarity.
   */
  page?: BehaviourPageVariant;
  /** Initial tab (Week shows the weekly charts). */
  defaultTab?: BehaviourTrendTab;
  /** Fired when a day chip (4–10) is pressed. */
  onDayChipPress?: (dayOfMonth: string) => void;
  /** Fired when Week / Day / Month tab changes. */
  onTabChange?: (tab: BehaviourTrendTab) => void;
  /** Trend tab: a trend bar was pressed. */
  onTrendBarTap?: (row: StressTimelineRow) => void;
  /** Trend tab: deactivated trend bars. */
  deactivatedTrendKeys?: readonly StressTimelineRow["key"][];
  /** Trend tab style; defaults to stress palette. */
  trendVariant?: "stress" | "bark";
  /** Day tab: “highlight of the day” play control. */
  onHighlightPlay?: () => void;
  /** Month tab: a month bar was pressed (year + 1…12). */
  onMonthBarPress?: (year: number, monthLabel: string) => void;
  /**
   * When true, only the body under the folder tabs is white; the tab “bed” shows the page background
   * (no solid fill behind the folder caps).
   */
  unfilledTabBed?: boolean;
  className?: string;
  style?: CSSProperties;
};

function visibleTabs(
  page: BehaviourPageVariant,
): { key: BehaviourTrendTab; label: string; disabled?: boolean }[] {
  const baseTabs: { key: BehaviourTrendTab; label: string; disabled?: boolean }[] = [
    { key: "week", label: page === "behavioural" ? "Trend" : "Week" },
    { key: "day", label: "Day" },
    { key: "month", label: "Month" },
  ];
  if (page === "analytics") {
    return baseTabs.filter((t) => t.key !== "month");
  }
  return baseTabs;
}

function coercedDefaultTab(
  page: BehaviourPageVariant,
  defaultTab: BehaviourTrendTab,
): BehaviourTrendTab {
  if (page === "analytics" && defaultTab === "month") {
    return "week";
  }
  return defaultTab;
}

/** Label position on each cap; hit target is the word only (`max-content` in styles). */
const TAB_BUTTON_LAYOUT: Record<BehaviourTrendTab, { left: number; padding: string }> = {
  week: { left: 0, padding: "4px 0 0 18px" },
  day: { left: 79, padding: "4px 0 0 10px" },
  month: { left: 155, padding: "4px 0 0 0px" },
};


function DayTabContent({
  onHighlightPlay,
}: {
  onHighlightPlay?: () => void;
}) {
  return (
    <div style={getBehaviourDayPageColumnStyles()}>
      <VideoWithPlaylistBlock title="Highlight of the day" onHighlightPlay={onHighlightPlay}>
        <BehaviourDayView />
      </VideoWithPlaylistBlock>
    </div>
  );
}

export function BehaviourTrendCard({
  page = "behavioural",
  defaultTab = "week",
  onDayChipPress: _onDayChipPress,
  onTabChange,
  onTrendBarTap,
  deactivatedTrendKeys,
  trendVariant = "stress",
  onHighlightPlay,
  onMonthBarPress,
  unfilledTabBed = false,
  className,
  style,
}: BehaviourTrendCardProps) {
  const [activeTab, setActiveTab] = useState<BehaviourTrendTab>(() =>
    coercedDefaultTab(page, defaultTab),
  );

  useEffect(() => {
    if (page === "analytics" && activeTab === "month") {
      setActiveTab("week");
    }
  }, [page, activeTab]);

  function selectTab(tab: BehaviourTrendTab) {
    if (page === "analytics" && tab === "month") {
      return;
    }
    setActiveTab(tab);
    onTabChange?.(tab);
  }

  function getLayerZIndex(tab: BehaviourTrendTab) {
    if (tab === activeTab) {
      return 4;
    }
    if (tab === "month") {
      return 3;
    }
    if (tab === "day") {
      return 2;
    }
    return 1;
  }

  const tabs = visibleTabs(page);
  const isBehavioural = page === "behavioural";

  function wrapBody(body: ReactNode) {
    if (!unfilledTabBed) {
      return body;
    }
    return <div style={getCardBodyPanelStyles()}>{body}</div>;
  }

  return (
    <article
      className={className}
      style={{ ...getRootStyles({ unfilledTabBed }), ...style }}
      data-figma-node="385:1372"
    >
      <div style={getFolderTabStripStyles()} role="tablist" aria-label="Behaviour range">
        <span style={getFolderTabLayerStyles(getLayerZIndex("week"))}>
          <span style={getFolderTabSvgWrapStyles()}>
            <BehaviourTabSvg
              variant="week"
              fill={activeTab === "week" ? colors.brandRegularYellow : colors.emergencyRed}
            />
          </span>
        </span>
        <span style={getFolderTabLayerStyles(getLayerZIndex("day"))}>
          <span style={getFolderTabSvgWrapStyles()}>
            <BehaviourTabSvg
              variant="day"
              fill={activeTab === "day" ? colors.brandRegularYellow : colors.emergencyRed}
            />
          </span>
        </span>
        {isBehavioural ? (
          <span style={getFolderTabLayerStyles(getLayerZIndex("month"))}>
            <span style={getFolderTabSvgWrapStyles()}>
              <BehaviourTabSvg
                variant="month"
                fill={activeTab === "month" ? colors.brandRegularYellow : colors.emergencyRed}
              />
            </span>
          </span>
        ) : null}

        <div style={getFolderTabButtonsRowStyles()}>
          {tabs.map(({ key, label, disabled }) => {
            const selected = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-disabled={disabled ?? false}
                disabled={disabled}
                style={getFolderTabHitTargetStyles(
                  !!disabled,
                  selected,
                  TAB_BUTTON_LAYOUT[key].left,
                  TAB_BUTTON_LAYOUT[key].padding,
                )}
                onClick={() => selectTab(key)}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "week"
        ? wrapBody(
            <Trend
              variant={trendVariant}
              showTabs={false}
              deactivatedKeys={deactivatedTrendKeys}
              onBarTap={onTrendBarTap}
              style={{ width: "100%" }}
            />,
          )
        : activeTab === "day"
          ? wrapBody(<DayTabContent onHighlightPlay={onHighlightPlay} />)
          : isBehavioural
            ? wrapBody(<BehaviourMonthView onMonthBarPress={onMonthBarPress} />)
            : null}
    </article>
  );
}

/** Analytics page: Week + Day only (no Month tab). Default: Day. */
export function BehaviourTrendCardAnalytics(props: Omit<BehaviourTrendCardProps, "page">) {
  const { defaultTab = "day", ...rest } = props;
  return <BehaviourTrendCard {...rest} page="analytics" defaultTab={defaultTab} />;
}

/** Behavioural page: Week, Day, and Month (default). */
export function BehaviourTrendCardBehavioural(props: Omit<BehaviourTrendCardProps, "page">) {
  return <BehaviourTrendCard {...props} page="behavioural" />;
}
