import { useState } from "react";
import {
  getItemProgressBlur,
  getVideoPlaylistDetailStyles,
  getVideoPlaylistDotStyles,
  getVideoPlaylistItemStyles,
  getVideoPlaylistListSectionSpacerStyles,
  getVideoPlaylistListSectionWrapperStyles,
  getVideoPlaylistListStyles,
  getVideoPlaylistMetricStackStyles,
  getVideoPlaylistRootStyles,
  getVideoPlaylistRowButtonStyles,
  getVideoPlaylistTimeStyles,
  getVideoPlaylistTimelineStyles,
  getVideoPlaylistTitleStyles,
  getVideoPlaylistToggleStyles,
  getVideoPlaylistToggleIconStyles,
} from "./VideoPlaylist.styles";

export const VIDEO_PLAYLIST_ITEMS = [
  { title: "Walking 2 min", time: "21:39" },
  { title: "Barking 20 sec", time: "18:44" },
  { title: "Walking 1 min", time: "15:28" },
  { title: "High heart rate 10 sec", time: "11:22" },
  { title: "Shaking 20 sec", time: "08:58" },
] as const;

/** Figma 572:1512 — bark clip playlist rows. */
export const BARK_CLIP_PLAYLIST_ITEMS = [
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "21:39" },
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "18:44" },
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "11:22" },
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "15:28" },
  { title: "Bark 3 minutes", detail: "MAX  130dB", time: "08:58" },
] as const;

export type VideoPlaylistClipVariant =
  | "behavioural"
  | "stress"
  | "bark"
  | "popUpPlaylist";

export type VideoPlaylistItem = {
  title: string;
  time: string;
  /** Second line for stress / bark clips (recovery, dB). Behavioural uses title only. */
  detail?: string;
};

export type VideoPlaylistProps = {
  /**
   * Behavioural clip: one title + time (Figma 427:751).
   * Stress / bark clips: title + detail + time (Figma 572:1455 / 572:1512).
   * Pop up playlist: gallery popup width/insets (Figma 575:1741).
   */
  clipVariant?: VideoPlaylistClipVariant;
  defaultOpened?: boolean;
  /** @default `VIDEO_PLAYLIST_ITEMS` */
  items?: readonly VideoPlaylistItem[];
  /**
   * Which event row is “current” (yellow dot). Others use grey.
   * Same highlight video plays for every index; the parent drives this from playback.
   */
  activeItemIndex?: number;
  /** Select another event: jump the parent video to that segment and play. */
  onSelectItem?: (index: number) => void;
};

export function VideoPlaylist({
  clipVariant = "behavioural",
  defaultOpened = false,
  items: itemsProp = VIDEO_PLAYLIST_ITEMS,
  activeItemIndex = 0,
  onSelectItem,
}: VideoPlaylistProps) {
  const [opened, setOpened] = useState(defaultOpened);
  const visibleItems = opened ? itemsProp : itemsProp.slice(0, 2);
  const n = visibleItems.length;

  const canSelect = typeof onSelectItem === "function";
  const useClipMetrics = clipVariant === "stress" || clipVariant === "bark";
  const popupLayout = clipVariant === "popUpPlaylist";

  const figmaNode =
    clipVariant === "stress"
      ? "572:1455"
      : clipVariant === "bark"
        ? "572:1512"
        : clipVariant === "popUpPlaylist"
          ? "575:1741"
          : undefined;

  function rowLabel(item: VideoPlaylistItem): string {
    if (useClipMetrics && item.detail) {
      return `${item.title}, ${item.detail}`;
    }
    return item.title;
  }

  function rowBody(item: VideoPlaylistItem, isActive: boolean) {
    if (useClipMetrics && item.detail) {
      return (
        <>
          <span style={getVideoPlaylistDotStyles(isActive)} aria-hidden />
          <div>
            <div style={getVideoPlaylistMetricStackStyles()}>
              <p style={getVideoPlaylistTitleStyles()}>{item.title}</p>
              <p style={getVideoPlaylistDetailStyles()}>{item.detail}</p>
            </div>
            <p style={getVideoPlaylistTimeStyles()}>{item.time}</p>
          </div>
        </>
      );
    }
    return (
      <>
        <span style={getVideoPlaylistDotStyles(isActive)} aria-hidden />
        <div>
          <p style={getVideoPlaylistTitleStyles()}>{item.title}</p>
          <p style={getVideoPlaylistTimeStyles()}>{item.time}</p>
        </div>
      </>
    );
  }

  return (
    <div
      style={getVideoPlaylistRootStyles(opened, popupLayout ? "popup" : "default")}
      data-figma-node={figmaNode}
    >
      <div style={getVideoPlaylistListSectionWrapperStyles(popupLayout ? "popup" : "default")}>
        <div style={getVideoPlaylistTimelineStyles(popupLayout ? "popup" : "default")} aria-hidden />
        <ul style={getVideoPlaylistListStyles(popupLayout ? "popup" : "default")}>
        {visibleItems.map((item, index) => {
          const isActive = index === activeItemIndex;
          const itemStyle = getVideoPlaylistItemStyles(
            opened ? 0 : getItemProgressBlur(index, n),
          );
          const inner = rowBody(item, isActive);
          if (canSelect) {
            return (
              <li key={`row-${index}-${item.time}`} style={itemStyle}>
                <button
                  type="button"
                  style={getVideoPlaylistRowButtonStyles()}
                  onClick={() => onSelectItem!(index)}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`Play ${rowLabel(item)}`}
                >
                  {inner}
                </button>
              </li>
            );
          }
          return (
            <li
              key={`row-${index}-${item.time}`}
              style={getVideoPlaylistItemStyles(
                opened ? 0 : getItemProgressBlur(index, n),
              )}
            >
              {inner}
            </li>
          );
        })}
        </ul>
      </div>
      <div style={getVideoPlaylistListSectionSpacerStyles()} aria-hidden />

      <button
        type="button"
        style={getVideoPlaylistToggleStyles(opened, popupLayout ? "popup" : "default")}
        onClick={() => setOpened((value) => !value)}
        aria-label={opened ? "Collapse playlist" : "Expand playlist"}
      >
        <span style={getVideoPlaylistToggleIconStyles()} aria-hidden />
      </button>
    </div>
  );
}
