import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Button } from "@/components/Button";
import { FolderTabSvg } from "@/components/FolderTabSvg";
import { VideoWithPlaylistBlock } from "@/components/BehaviourTrendCard/VideoWithPlaylistBlock";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import type { StressTimelineRow } from "@/components/StressTrend";
import {
  getAlbumNameInputStyles,
  getAlbumNameLabelRowStyles,
  getAlbumNameLabelTextStyles,
  getBodyStyles,
  getFieldsColumnStyles,
  getInnerStackStyles,
  getRootStyles,
  getTabHostStyles,
  getTabSvgStyles,
} from "./CreateAlbumCard.styles";

const POPUP_STRESS_CLIP_ITEMS = [
  { title: "Stress minutes 18 min", detail: "Recovery time 7 min", time: "9:39 PM" },
  { title: "Stress minutes 12 min", detail: "Recovery time 5 min", time: "6:44 PM" },
  { title: "Stress minutes 9 min", detail: "Recovery time 4 min", time: "3:28 PM" },
  { title: "Stress minutes 6 min", detail: "Recovery time 3 min", time: "11:22 AM" },
  { title: "Stress minutes 4 min", detail: "Recovery time 2 min", time: "8:58 AM" },
] as const;

const POPUP_BARK_CLIP_ITEMS = [
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "9:39 PM" },
  { title: "Bark 2 minutes", detail: "MAX  120dB", time: "6:44 PM" },
  { title: "Bark 1 minute", detail: "MAX  110dB", time: "3:28 PM" },
  { title: "Bark 30 sec", detail: "MAX  105dB", time: "11:22 AM" },
  { title: "Bark 20 sec", detail: "MAX  100dB", time: "8:58 AM" },
] as const;

export type CreateAlbumCardProps = {
  /** Called when the user taps Add with a non-empty title */
  onAdd?: (data: { title: string; isAlert: boolean }) => void;
  /** Called when the user taps "Add context" in edited popup mode. */
  onRequestEdit?: () => void;
  /**
   * - `createAlbumCard` = original add-album card
   * - `popUpStressCardEdited` = context popup card (Figma 575:1869)
   * - `popUpStressCardEditing` = popup with editable alert card name + "Upload context"
   * - `popUpYesNo` = gallery prompt + No / Add (Figma 596:2829)
   */
  variant?: "createAlbumCard" | "popUpStressCardEdited" | "popUpStressCardEditing" | "popUpYesNo";
  /** Figma 596:2829 — line above the actions (default: gallery copy). */
  galleryPrompt?: string;
  /** popUpYesNo — outlined button label (default “No”). */
  galleryDeclineLabel?: string;
  /** popUpYesNo — yellow button label (default “Add”). */
  galleryConfirmLabel?: string;
  /** Yellow “Add” (confirm). */
  onGalleryAdd?: () => void;
  /** Outlined “No” (decline). */
  onGalleryNo?: () => void;
  /** Default context text for popup stress/bark cards when user has not typed one yet. */
  popupDefaultContext?: string;
  /** Popup metrics copy style. */
  popupMetricsVariant?: "stress" | "bark" | "behaviour";
  /** Current trend state for Ignore/Activate button. */
  trendDeactivated?: boolean;
  selectedTrendKey?: StressTimelineRow["key"] | null;
  /** Toggle selected trend row active/deactivated state. */
  onToggleTrendDeactivated?: () => void;
  className?: string;
  style?: CSSProperties;
};

/**
 * Figma · node 380:359 — tab (vector), 16px stack spacing, word buttons:
 * album title → editable text input, Alert? → toggleable pill,
 * Add → `add` (default).
 */
export function CreateAlbumCard({
  onAdd,
  onRequestEdit,
  variant = "createAlbumCard",
  popupDefaultContext,
  popupMetricsVariant = "stress",
  trendDeactivated = false,
  selectedTrendKey,
  onToggleTrendDeactivated,
  galleryPrompt = "Add image from phone gallery?",
  galleryDeclineLabel = "No",
  galleryConfirmLabel = "Add",
  onGalleryAdd,
  onGalleryNo,
  className,
  style,
}: CreateAlbumCardProps) {
  const [albumName, setAlbumName] = useState("");
  const [isAlert, setIsAlert] = useState(false);
  const [popupName, setPopupName] = useState(popupDefaultContext ?? "");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const popupTextareaRef = useRef<HTMLTextAreaElement>(null);

  function autoResize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }

  function autoResizePopup() {
    const el = popupTextareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }

  useEffect(() => {
    if (variant === "popUpStressCardEdited" || variant === "popUpStressCardEditing") {
      setPopupName(popupDefaultContext ?? "");
    }
  }, [popupDefaultContext, variant]);

  function handleAdd() {
    const trimmed = albumName.trim();
    if (!trimmed) return;
    onAdd?.({ title: trimmed, isAlert });
    setAlbumName("");
    setIsAlert(false);
  }

  function handlePopupSubmit() {
    if (variant === "popUpStressCardEdited") {
      onRequestEdit?.();
      return;
    }
    const trimmed = popupName.trim();
    if (!trimmed) return;
    onAdd?.({ title: trimmed, isAlert: variant === "popUpStressCardEditing" });
  }

  if (variant === "popUpYesNo") {
    return (
      <article
        className={className}
        style={{
          width: 264,
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 10px 28px rgba(36, 36, 36, 0.14)",
          ...style,
        }}
        aria-label="Gallery confirmation"
        data-figma-node="596:2829"
      >
        <div style={getTabHostStyles()} aria-hidden="true">
          <span style={getTabSvgStyles()}>
            <FolderTabSvg />
          </span>
        </div>
        <div
          style={{
            backgroundColor: colors.white,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            marginTop: -1,
            padding: "16px 8px 10px 8px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 24,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", width: "100%" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                paddingInline: 16,
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily: fontFamily.sans,
                  fontSize: fontSize.subbody,
                  lineHeight: lineHeight.subbody,
                  fontWeight: fontWeight.regular,
                  color: colors.textHierarchy3,
                  textAlign: "left",
                  width: "100%",
                }}
              >
                {galleryPrompt}
              </p>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <Button kind="pill-text" pill="alertOutline" type="button" onClick={onGalleryNo}>
              {galleryDeclineLabel}
            </Button>
            <Button kind="pill-text" pill="add" type="button" onClick={onGalleryAdd}>
              {galleryConfirmLabel}
            </Button>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "popUpStressCardEdited" || variant === "popUpStressCardEditing") {
    const showMetrics = popupMetricsVariant !== "behaviour";
    const primaryMetricLabel =
      popupMetricsVariant === "bark" ? "Avg bark time" : "Avg stress minutes";
    const secondaryMetricLabel =
      popupMetricsVariant === "bark" ? "Avg bark dB" : "Avg recovery time";
    const primaryMetricValue = popupMetricsVariant === "bark" ? "3 min" : "10 min";
    const secondaryMetricValue = popupMetricsVariant === "bark" ? "130 dB" : "14 min";
    const canEditName = variant === "popUpStressCardEditing";
    const popupLabel = canEditName ? "Upload context" : "Update context";
    return (
      <article
        className={className}
        style={{
          width: 264,
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 10px 28px rgba(36, 36, 36, 0.14)",
          ...style,
        }}
        aria-label="Pop up card"
        data-figma-node="575:1869"
      >
        <div style={getTabHostStyles()} aria-hidden="true">
          <span style={getTabSvgStyles()}>
            <FolderTabSvg />
          </span>
        </div>
        <div
          style={{
            backgroundColor: colors.white,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            marginTop: -1,
            padding: "16px 10px 10px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
            <p
              style={{
                margin: 0,
                paddingInline: 16,
                fontFamily: fontFamily.sans,
                fontSize: fontSize.subbody,
                lineHeight: lineHeight.subbody,
                color: colors.textHierarchy3,
              }}
            >
              Pattern
            </p>
            <p
              style={{
                margin: 0,
                paddingInline: 16,
                fontFamily: fontFamily.sans,
                fontSize: fontSize.body,
                lineHeight: lineHeight.body,
                color: colors.textHierarchy2,
              }}
            >
              summarized pattern
            </p>
            {showMetrics ? (
              <div
                style={{
                  paddingInline: 16,
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 8,
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontFamily: fontFamily.sans,
                    fontSize: fontSize.subbody,
                    lineHeight: lineHeight.subbody,
                    color: colors.textHierarchy3,
                    flex: 1,
                  }}
                >
                  {primaryMetricLabel}:{" "}
                  <span style={{ color: colors.textHierarchy1 }}>{primaryMetricValue}</span>
                  <br />
                  {secondaryMetricLabel}:{" "}
                  <span style={{ color: colors.textHierarchy1 }}>{secondaryMetricValue}</span>
                  <br />
                  Time occured: <span style={{ color: colors.textHierarchy1 }}>8:34am</span>
                </p>
                <p
                  style={{
                    margin: 0,
                    fontFamily: fontFamily.sans,
                    fontSize: fontSize.subbody,
                    lineHeight: lineHeight.subbody,
                    color: colors.textHierarchy3,
                    textAlign: "right",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span style={{ color: colors.emergencyRed }}>↗ 20%</span>
                  <br />
                  <span style={{ color: colors.safeGreen }}>↘ 12%</span>
                </p>
              </div>
            ) : null}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
            <VideoWithPlaylistBlock
              title={popupMetricsVariant === "bark" ? "Bark clips" : "Stress clips"}
              clipVariant="popUpPlaylist"
              items={popupMetricsVariant === "bark" ? POPUP_BARK_CLIP_ITEMS : POPUP_STRESS_CLIP_ITEMS}
              highlightStyle={{ width: 238, height: 134, aspectRatio: "238 / 134", marginInline: 0 }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
            <p
              style={{
                margin: 0,
                paddingInline: 16,
                fontFamily: fontFamily.sans,
                fontSize: fontSize.subbody,
                lineHeight: lineHeight.subbody,
                color: colors.textHierarchy3,
              }}
            >
              Context
            </p>
            {canEditName ? (
              <textarea
                ref={popupTextareaRef}
                rows={1}
                value={popupName}
                placeholder="eg: After i left home..."
                onChange={(event) => {
                  setPopupName(event.target.value);
                  autoResizePopup();
                }}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  border: `1px solid ${colors.textHierarchy4}`,
                  borderRadius: 12,
                  padding: "8px 16px",
                  fontFamily: fontFamily.sans,
                  fontSize: fontSize.body,
                  lineHeight: lineHeight.body,
                  fontWeight: fontWeight.regular,
                  color: colors.textHierarchy2,
                  resize: "none",
                  overflow: "hidden",
                  outline: "none",
                  minHeight: 56,
                }}
                aria-label="Context"
              />
            ) : (
              <p
                style={{
                  margin: 0,
                  paddingInline: 16,
                  fontFamily: fontFamily.sans,
                  fontSize: fontSize.subbody,
                  lineHeight: lineHeight.subbody,
                  color: popupName ? colors.textHierarchy2 : colors.textHierarchy3,
                }}
              >
                {popupName || "eg: After i left home..."}
              </p>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, width: "100%" }}>
            <Button kind="pill-text" pill="add" onClick={handlePopupSubmit} style={{ alignSelf: "flex-end" }}>
              {popupLabel}
            </Button>
            <Button
              kind="pill-text"
              pill="alertOutline"
              onClick={onToggleTrendDeactivated}
              disabled={!selectedTrendKey}
            >
              {trendDeactivated ? "Activate" : "Deactivate"}
            </Button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={className}
      style={{ ...getRootStyles(), ...style }}
      aria-label="Create album"
      data-figma-node="380:359"
    >
      <div style={getInnerStackStyles()}>
        <div style={getTabHostStyles()} aria-hidden="true">
          <span style={getTabSvgStyles()}>
            <FolderTabSvg />
          </span>
        </div>
        <div style={getBodyStyles()}>
          <div style={getFieldsColumnStyles()}>
            <div style={getAlbumNameLabelRowStyles()}>
              <p style={getAlbumNameLabelTextStyles()}>Album name</p>
            </div>
            <textarea
              ref={textareaRef}
              rows={1}
              placeholder="e.g. Ankle sprain"
              value={albumName}
              onChange={(e) => {
                setAlbumName(e.target.value);
                autoResize();
              }}
              style={getAlbumNameInputStyles()}
              aria-label="Album name"
            />
            <Button
              kind="pill-text"
              pill={isAlert ? "alertDanger" : "alertOutline"}
              type="button"
              onClick={() => setIsAlert((v) => !v)}
            >
              Alert
            </Button>
          </div>
          <Button
            kind="pill-text"
            pill="add"
            type="button"
            onClick={handleAdd}
          />
        </div>
      </div>
    </article>
  );
}

/** Alias for variant-rich component naming used in Figma ("pop up card"). */
export const PopUpCard = CreateAlbumCard;
