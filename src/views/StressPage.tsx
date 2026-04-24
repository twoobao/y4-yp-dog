import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SeparatePageHeader } from "@/components/SeparatePageHeader";
import { Trend } from "@/components/StressTrend";
import { CreateAlbumCard } from "@/components/CreateAlbumCard";
import {
  getStressPageBackButtonStyles,
  getStressPageFrameStyles,
  getStressPageHeaderIconButtonStyles,
  getStressPageIconImgStyles,
  getStressPageRootStyles,
  getStressPageTitleGroupStyles,
  getStressPageTitleTextStyles,
  getStressPageTopBarStyles,
  getStressScrollContentStyles,
  getStressScrollHostStyles,
  getStressSectionSpacer16Styles,
} from "./StressPage.styles";

import arrowBackUrl from "../../svg icon/Property 1=arrow_back_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import settingsIconUrl from "../../svg icon/Property 1=settings_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";

/**
 * Figma 394:1887 — Stress detail: back + title, `SeparatePageHeader`, `StressTrend`, date row, stress clips + playlist.
 */
export function StressPage() {
  const navigate = useNavigate();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [stressContext, setStressContext] = useState<string | null>(null);
  const [popupMode, setPopupMode] = useState<"edited" | "editing">("edited");
  const [deactivatedRows, setDeactivatedRows] = useState<("green" | "orange" | "red")[]>([]);
  const [selectedTrendKey, setSelectedTrendKey] = useState<"green" | "orange" | "red" | null>(null);

  return (
    <main style={getStressPageRootStyles()}>
      <div style={getStressPageFrameStyles()} data-figma-node="394-1887">
        <div className="month-h-scroll" style={getStressScrollHostStyles()}>
          <div style={getStressScrollContentStyles()}>
            <div style={getStressPageTopBarStyles()}>
              <div style={getStressPageTitleGroupStyles()}>
                <button
                  type="button"
                  style={getStressPageBackButtonStyles()}
                  onClick={() => navigate(-1)}
                  aria-label="Back"
                >
                  <img src={arrowBackUrl} alt="" aria-hidden style={getStressPageIconImgStyles()} />
                </button>
                <h1 style={getStressPageTitleTextStyles()}>Stress</h1>
              </div>
              <button
                type="button"
                style={getStressPageHeaderIconButtonStyles()}
                aria-label="Settings"
              >
                <img src={settingsIconUrl} alt="" aria-hidden style={getStressPageIconImgStyles()} />
              </button>
            </div>

            <div style={getStressSectionSpacer16Styles()}>
              <div
                role="button"
                tabIndex={0}
                onClick={() => {
                  setPopupMode("edited");
                  setIsPopupOpen(true);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setPopupMode("edited");
                    setIsPopupOpen(true);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <SeparatePageHeader variant="stress" />
              </div>
            </div>

            <div style={getStressSectionSpacer16Styles()}>
              <Trend
                variant="stress"
                deactivatedKeys={deactivatedRows}
                unfilledTabBed
                onBarTap={(row) => {
                  setSelectedTrendKey(row.key);
                  setPopupMode("edited");
                  setIsPopupOpen(true);
                }}
              />
            </div>
          </div>
        </div>
      </div>
      {isPopupOpen ? (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1200,
            padding: 16,
            boxSizing: "border-box",
          }}
          onClick={() => setIsPopupOpen(false)}
          role="presentation"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <CreateAlbumCard
              variant={
                popupMode === "edited" ? "popUpStressCardEdited" : "popUpStressCardEditing"
              }
              popupDefaultContext={
                popupMode === "edited" ? (stressContext ?? "wander") : (stressContext ?? "")
              }
              popupMetricsVariant="stress"
              selectedTrendKey={selectedTrendKey}
              trendDeactivated={selectedTrendKey ? deactivatedRows.includes(selectedTrendKey) : false}
              onToggleTrendDeactivated={() => {
                if (!selectedTrendKey) return;
                const key = selectedTrendKey;
                let deactivateJustApplied = false;
                setDeactivatedRows((prev) => {
                  if (prev.includes(key)) {
                    return prev.filter((k) => k !== key);
                  }
                  deactivateJustApplied = true;
                  return [...prev, key];
                });
                if (deactivateJustApplied) {
                  setIsPopupOpen(false);
                }
              }}
              onRequestEdit={() => setPopupMode("editing")}
              onAdd={({ title }) => {
                setStressContext(title);
                setPopupMode("edited");
              }}
            />
          </div>
        </div>
      ) : null}
    </main>
  );
}
