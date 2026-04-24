import { JoystickControls } from "@/components/JoystickControls";
import { LiveCamHeroImage } from "@/components/LiveCamHeroImage";
import {
  getLiveCamFrameStyles,
  getLiveCamHeaderStyles,
  getLiveCamPageStyles,
  getLiveCamSettingsIconStyles,
  getLiveCamTitleStyles,
  getLiveCamTopSectionStyles,
} from "./LiveCamPage.styles";

import settingsIconUrl from "../../svg icon/Property 1=settings_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import reusableImageUrl from "../components/resuable image.png";

const LIVE_CAM_IMAGE_SRC = reusableImageUrl;

export function LiveCamPage() {
  return (
    <main style={getLiveCamPageStyles()}>
      <div style={getLiveCamFrameStyles()}>
        <section style={getLiveCamTopSectionStyles()}>
          <header style={getLiveCamHeaderStyles()}>
            <h1 style={getLiveCamTitleStyles()}>Live Cam</h1>
            <img src={settingsIconUrl} alt="" aria-hidden style={getLiveCamSettingsIconStyles()} />
          </header>

          <LiveCamHeroImage src={LIVE_CAM_IMAGE_SRC} />
        </section>

        <JoystickControls />
      </div>
    </main>
  );
}
