import { useMemo, useState } from "react";
import { colors, fontFamily, lineHeight } from "@/theme";
import {
  buildMonthActiveChart,
  buildMonthRestChart,
  formatMonthViewIndicatorForYear,
  getDefaultMonthViewYears,
  monthNumLabelToSparseAxisLabel,
} from "./behaviourMonthModel";
import { formatHoursForTooltip, type ChartViewModel } from "./behaviourWeekModel";
import {
  getAvgCaptionStyles,
  getChartBottomBaselineStyles,
  getChartShellStyles,
  getDatePillButtonStyles,
  getDatePillTextStyles,
  getDurationLabelRowStyles,
  getDurationValueNumStyles,
  getDurationValueUnitStyles,
  getFooterSpacerStyles,
  getLegendColumnStyles,
  getLegendDottedLineStyles,
  getLegendRowStyles,
  getLegendTextBjornStyles,
  getLegendTextSecondaryStyles,
  getMonthBarStyles,
  getMonthBarsRowStyles,
  getMonthBodyStyles,
  getMonthDateRowStyles,
  getMonthHScrollTrackStyles,
  getMonthViewIndicatorLabelStyles,
  getMonthViewIndicatorRowStyles,
  getMonthYearPanelStyles,
  getRefLineStyles,
  getSectionBlockStyles,
  getSectionTitleRowStyles,
  getSectionTitleStyles,
  getSubtitleLegendRowStyles,
} from "./BehaviourTrendCard.styles";

function HrMinFragment({
  hours,
  minutes,
  textColor,
}: {
  hours: number;
  minutes: number;
  textColor: string;
}) {
  const num = getDurationValueNumStyles();
  const unit = getDurationValueUnitStyles();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-end",
        gap: 2,
        fontFamily: fontFamily.sans,
        color: textColor,
      }}
    >
      <p style={{ ...num, color: textColor }}>{hours}</p>
      <p style={{ ...unit, color: textColor }}>hr</p>
      {minutes > 0 ? (
        <>
          <p style={{ ...num, color: textColor }}>{minutes}</p>
          <p style={{ ...unit, color: textColor }}>min</p>
        </>
      ) : null}
    </div>
  );
}

function DurationLabelRow({
  greyHours,
  greyMinutes,
  yellowHours,
  yellowMinutes,
}: {
  greyHours: number;
  greyMinutes: number;
  yellowHours: number;
  yellowMinutes: number;
}) {
  return (
    <div style={getDurationLabelRowStyles()}>
      <HrMinFragment hours={greyHours} minutes={greyMinutes} textColor={colors.textHierarchy3} />
      <HrMinFragment hours={yellowHours} minutes={yellowMinutes} textColor={colors.brandRegularYellow} />
    </div>
  );
}

function LegendBlock() {
  return (
    <div style={getLegendColumnStyles()}>
      <div style={getLegendRowStyles()}>
        <hr style={getLegendDottedLineStyles(colors.brandRegularYellow)} />
        <p style={getLegendTextBjornStyles()}>Bjorn</p>
      </div>
      <div style={getLegendRowStyles()}>
        <hr style={getLegendDottedLineStyles(colors.textHierarchy4)} />
        <p style={getLegendTextSecondaryStyles()}>Same age, breed</p>
      </div>
    </div>
  );
}

function MonthChartSection({
  title,
  chart,
  year,
  onMonthBarPress,
}: {
  title: string;
  chart: ChartViewModel;
  year: number;
  onMonthBarPress?: (y: number, monthLabel: string) => void;
}) {
  const { bars, shellH, barRowHeight, yellowLineTop, greyLineTop, yellowHours, yellowMinutes, greyLabelHours, greyLabelMinutes } =
    chart;
  return (
    <div style={getSectionBlockStyles()}>
      <div style={getSectionTitleRowStyles()}>
        <h3 style={getSectionTitleStyles()}>{title}</h3>
      </div>

      <div style={getSubtitleLegendRowStyles()}>
        <p style={getAvgCaptionStyles()}>Avg this year</p>
        <LegendBlock />
      </div>

      <div style={getChartShellStyles(shellH)}>
        <hr style={getChartBottomBaselineStyles()} />
        <hr style={getRefLineStyles(yellowLineTop, colors.brandRegularYellow)} />
        <hr style={getRefLineStyles(greyLineTop, colors.textHierarchy4)} />
        <DurationLabelRow
          greyHours={greyLabelHours}
          greyMinutes={greyLabelMinutes}
          yellowHours={yellowHours}
          yellowMinutes={yellowMinutes}
        />

        <div style={getMonthBarsRowStyles(barRowHeight)}>
          {bars.map((bar) => (
            <div
              key={`${title}-${year}-bar-${bar.label}`}
              style={getMonthBarStyles(bar.h, bar.tone)}
              title={formatHoursForTooltip(bar.hours)}
            />
          ))}
        </div>
      </div>

      <div style={getMonthDateRowStyles()}>
        {bars.map((bar) => {
          const axis = monthNumLabelToSparseAxisLabel(bar.label);
          return (
            <div
              key={`${title}-${year}-date-${bar.label}`}
              style={{
                flex: "1 1 0",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
              }}
            >
              {axis != null ? (
                <button
                  type="button"
                  style={{
                    ...getDatePillButtonStyles(),
                    maxWidth: 44,
                    padding: "4px 2px",
                  }}
                  onClick={() => onMonthBarPress?.(year, bar.label)}
                  aria-label={`${year} ${axis}`}
                >
                  <span style={getDatePillTextStyles(bar.tone === "highlight")}>
                    {axis}
                  </span>
                </button>
              ) : (
                <span style={{ minHeight: lineHeight.subbody, display: "block" }} aria-hidden />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export type BehaviourMonthViewProps = {
  onMonthBarPress?: (year: number, monthLabel: string) => void;
};

export function BehaviourMonthView({ onMonthBarPress }: BehaviourMonthViewProps) {
  const [now] = useState(() => new Date());
  const years = useMemo(() => getDefaultMonthViewYears(now), [now]);

  return (
    <div style={getMonthBodyStyles()}>
      <div
        className="month-h-scroll"
        style={getMonthHScrollTrackStyles()}
        role="region"
        aria-label="Behaviour by year, from 2024"
      >
        {years.map((year) => {
          const active = buildMonthActiveChart(year, now);
          const rest = buildMonthRestChart(year, now);
          return (
            <div key={year} style={getMonthYearPanelStyles()}>
              <div
                style={getMonthViewIndicatorRowStyles()}
                data-figma-node="551-1748"
                aria-label={`Month view ${formatMonthViewIndicatorForYear(year, now)}`}
              >
                <p
                  data-figma-node="551-1750"
                  style={getMonthViewIndicatorLabelStyles()}
                >
                  {formatMonthViewIndicatorForYear(year, now)}
                </p>
              </div>
              <MonthChartSection
                title="Active time"
                chart={active}
                year={year}
                onMonthBarPress={onMonthBarPress}
              />
              <MonthChartSection
                title="Rest time"
                chart={rest}
                year={year}
                onMonthBarPress={onMonthBarPress}
              />
              <div style={getFooterSpacerStyles()} aria-hidden />
            </div>
          );
        })}
      </div>
    </div>
  );
}
