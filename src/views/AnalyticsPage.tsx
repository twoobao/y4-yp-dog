import { useNavigate } from "react-router-dom";
import { PetNameDropdown } from "@/components/PetNameDropdown";
import { AnalyticsGlance } from "@/components/AnalyticsGlance";
import { BehaviourTrendCardAnalytics } from "@/components/BehaviourTrendCard";
import {
  getAnalyticsFrameStyles,
  getAnalyticsGlanceRowStyles,
  getAnalyticsMainStackStyles,
  getAnalyticsPageStyles,
  getAnalyticsScrollContentStyles,
  getAnalyticsScrollHostStyles,
  getAnalyticsTitleRowStyles,
  getAnalyticsTitleStyles,
} from "./AnalyticsPage.styles";

/**
 * Figma 561:2799 — Analytics: heading + dropdown, glance tiles, behaviour card (unfilled tab bed).
 */
export function AnalyticsPage() {
  const navigate = useNavigate();
  return (
    <main style={getAnalyticsPageStyles()}>
      <div style={getAnalyticsFrameStyles()} data-figma-node="561-2799">
        <div className="month-h-scroll" style={getAnalyticsScrollHostStyles()}>
          <div style={getAnalyticsScrollContentStyles()}>
            <header style={getAnalyticsTitleRowStyles()}>
              <h1 style={getAnalyticsTitleStyles()}>Analytics</h1>
              <PetNameDropdown />
            </header>

            <div style={getAnalyticsGlanceRowStyles()}>
              <AnalyticsGlance
                variant="stressAlert"
                interactive
                onClick={() => navigate("/stress")}
              />
              <AnalyticsGlance
                variant="abnormalBark"
                interactive
                onClick={() => navigate("/bark")}
              />
              <AnalyticsGlance
                variant="abnormalBehaviour"
                interactive
                onClick={() => navigate("/behaviour")}
              />
            </div>

            <div style={getAnalyticsMainStackStyles()}>
              <BehaviourTrendCardAnalytics unfilledTabBed />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
