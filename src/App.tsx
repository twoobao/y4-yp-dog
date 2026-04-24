import { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnalyticsPage } from "./views/AnalyticsPage";
import { ComponentPreview } from "./views/ComponentPreview";
import { GalleryPage } from "./views/GalleryPage";
import { GalleryRecentBrowsePage } from "./views/GalleryRecentBrowsePage";
import { GalleryRecentSelectPage } from "./views/GalleryRecentSelectPage";
import { GalleryPhotoDetailPage } from "./views/GalleryPhotoDetailPage";
import { LiveCamPage } from "./views/LiveCamPage";
import { StressPage } from "./views/StressPage";
import { BarkPage } from "./views/BarkPage";
import { BehaviourPage } from "./views/BehaviourPage";
import { BottomNavBar, type BottomNavItemKey } from "./components/BottomNavBar";
import { OnboardingPage } from "./views/OnboardingPage";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isPhoneFrameRoute =
    location.pathname === "/onboarding" ||
    location.pathname === "/" ||
    location.pathname === "/live" ||
    location.pathname === "/analytics" ||
    location.pathname === "/stress" ||
    location.pathname === "/bark" ||
    location.pathname === "/behaviour" ||
    location.pathname.startsWith("/gallery/recent");

  const showBottomNav =
    isPhoneFrameRoute && location.pathname !== "/onboarding";

  // Shortcut for developers: Shift + L goes to Component Preview
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.shiftKey && event.key === "L") {
        navigate("/preview");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  const activeItem: BottomNavItemKey =
    location.pathname === "/live"
      ? "live"
      : location.pathname === "/analytics" ||
          location.pathname === "/stress" ||
          location.pathname === "/bark" ||
          location.pathname === "/behaviour"
        ? "analytics"
        : "album";

  const handleNavSelect = (item: BottomNavItemKey) => {
    if (item === "album") {
      navigate("/");
      return;
    }

    if (item === "live") {
      navigate("/live");
      return;
    }

    if (item === "analytics") {
      navigate("/analytics");
    }
  };

  return (
    <>
      <Routes>
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/" element={<GalleryPage />} />
        <Route path="/gallery/recent" element={<GalleryRecentBrowsePage />} />
        <Route path="/gallery/recent/photo/:photoId" element={<GalleryPhotoDetailPage />} />
        <Route path="/gallery/recent/select" element={<GalleryRecentSelectPage />} />
        <Route path="/live" element={<LiveCamPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/stress" element={<StressPage />} />
        <Route path="/bark" element={<BarkPage />} />
        <Route path="/behaviour" element={<BehaviourPage />} />
        <Route path="/preview" element={<ComponentPreview />} />
      </Routes>

      <div
        style={{
          position: "fixed",
          left: "50%",
          bottom:
            showBottomNav ? "max(calc((100vh - 844px) / 2), 0px)" : 0,
          transform: "translateX(-50%)",
          width: 390,
          display: "flex",
          justifyContent: "center",
          zIndex: 1000,
        }}
      >
        {showBottomNav ? (
          <BottomNavBar activeItem={activeItem} onSelect={handleNavSelect} />
        ) : null}
      </div>
    </>
  );
}
