import type { CSSProperties } from "react";

export function getLiveCamHeroImageWrapStyles(): CSSProperties {
  return {
    width: 355,
    height: 200,
    borderRadius: 20,
    overflow: "hidden",
    flexShrink: 0,
  };
}

export function getLiveCamHeroImageStyles(): CSSProperties {
  return {
    width: "100%",
    height: "100%",
    display: "block",
    objectFit: "cover",
  };
}
