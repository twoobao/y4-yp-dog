import { useRef, useState, type ReactNode } from "react";
import type { CSSProperties } from "react";
import {
  VideoPlaylist,
  VIDEO_PLAYLIST_ITEMS,
  type VideoPlaylistClipVariant,
  type VideoPlaylistItem,
} from "@/components/VideoPlaylist";
import { HighlightOfTheDay, type HighlightOfTheDayHandle } from "./HighlightOfTheDay";

export type VideoWithPlaylistBlockProps = {
  title: string;
  /** @default `"behavioural"` — stress / bark screens use Figma 572 clip rows. */
  clipVariant?: VideoPlaylistClipVariant;
  /** @default `VIDEO_PLAYLIST_ITEMS` */
  items?: readonly VideoPlaylistItem[];
  onHighlightPlay?: () => void;
  highlightStyle?: CSSProperties;
  children?: ReactNode;
};

/**
 * Video hero + event list (shared by behaviour “day” and Stress “clips” screens). Same file for all segments; dots jump on tap; ends advance segment.
 */
export function VideoWithPlaylistBlock({
  title,
  clipVariant = "behavioural",
  items = VIDEO_PLAYLIST_ITEMS,
  onHighlightPlay,
  highlightStyle,
  children,
}: VideoWithPlaylistBlockProps) {
  const highlightRef = useRef<HighlightOfTheDayHandle>(null);
  const [playlistEventIndex, setPlaylistEventIndex] = useState(0);
  const eventCount = items.length;

  function handleSelectItem(index: number) {
    setPlaylistEventIndex(index);
    queueMicrotask(() => {
      highlightRef.current?.seekToEventIndex(index, eventCount);
      void highlightRef.current?.play();
    });
  }

  function handleVideoEnded() {
    setPlaylistEventIndex((prev) => {
      if (prev >= eventCount - 1) {
        return prev;
      }
      const next = prev + 1;
      queueMicrotask(() => {
        highlightRef.current?.seekToEventIndex(next, eventCount);
        void highlightRef.current?.play();
      });
      return next;
    });
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        <HighlightOfTheDay
          ref={highlightRef}
          title={title}
          onPlayClick={onHighlightPlay}
          onVideoEnded={handleVideoEnded}
          style={highlightStyle}
        />
        <VideoPlaylist
          clipVariant={clipVariant}
          items={items}
          defaultOpened={false}
          activeItemIndex={playlistEventIndex}
          onSelectItem={handleSelectItem}
        />
      </div>
      {children}
    </>
  );
}
