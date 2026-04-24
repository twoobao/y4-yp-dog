import { Button } from "@/components/Button";
import {
  getDPadArrowIconStyles,
  getDPadArrowStyles,
  getDPadBaseStyles,
  getDPadCenterStyles,
  getDPadStyles,
  getJoystickRowStyles,
} from "./JoystickControls.styles";

import arrowDropUpIconUrl from "../../../svg icon/Property 1=arrow_drop_up_48dp_C9CBE0_FILL0_wght400_GRAD0_opsz48 1.svg?url";

export type JoystickControlsProps = {
  onDirectionPress?: (direction: "up" | "down" | "left" | "right") => void;
  onMicPress?: () => void;
  onCameraPress?: () => void;
};

function DirectionButton({
  direction,
  onPress,
}: {
  direction: "up" | "down" | "left" | "right";
  onPress?: (direction: "up" | "down" | "left" | "right") => void;
}) {
  return (
    <button
      type="button"
      style={getDPadArrowStyles(direction)}
      aria-label={`${direction} direction`}
      onClick={onPress ? () => onPress(direction) : undefined}
    >
      <img src={arrowDropUpIconUrl} alt="" aria-hidden style={getDPadArrowIconStyles()} />
    </button>
  );
}

export function JoystickControls({
  onDirectionPress,
  onMicPress,
  onCameraPress,
}: JoystickControlsProps) {
  return (
    <div style={getJoystickRowStyles()}>
      <Button kind="icon-circle" tone="primary" icon="mic" aria-label="Microphone" onClick={onMicPress} />

      <div style={getDPadStyles()}>
        <div style={getDPadBaseStyles()} />
        <div style={getDPadCenterStyles()} />
        <DirectionButton direction="up" onPress={onDirectionPress} />
        <DirectionButton direction="down" onPress={onDirectionPress} />
        <DirectionButton direction="left" onPress={onDirectionPress} />
        <DirectionButton direction="right" onPress={onDirectionPress} />
      </div>

      <Button kind="icon-circle" tone="primary" icon="camera" aria-label="Camera" onClick={onCameraPress} />
    </div>
  );
}
