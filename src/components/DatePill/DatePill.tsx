import {
  getDatePillContainerStyles,
  getDatePillDateStyles,
  getDatePillDayStyles,
  type DatePillVariant,
} from "./DatePill.styles";

export type DatePillProps = {
  variant?: DatePillVariant;
  dayLabel?: string;
  dateLabel?: string;
};

export function DatePill({
  variant = "notToday",
  dayLabel = "Thur",
  dateLabel = "5",
}: DatePillProps) {
  const isMini = variant === "miniDate" || variant === "miniDateActive";

  return (
    <div style={getDatePillContainerStyles(variant)}>
      <p style={getDatePillDayStyles(variant)}>{isMini ? dateLabel : dayLabel}</p>
      {!isMini ? <p style={getDatePillDateStyles(variant)}>{dateLabel}</p> : null}
    </div>
  );
}
