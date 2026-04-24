import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  forwardRef,
} from "react";
import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import { HIGHLIGHT_OF_THE_DAY_VIDEO_SRC } from "./highlightVideoConstants";
import {
  getVideoHighlightRangeInputStyles,
  getVideoHighlightTimeTextStyles,
  getVideoHighlightTimelineBarStyles,
  videoHighlightWrap,
} from "./VideoHighlightStyles";

const LABEL_INSET = 16;

const vignette: CSSProperties = {
  position: "absolute",
  inset: 0,
  borderRadius: 20,
  boxShadow: "inset 0px 50px 40px 0px rgba(0,0,0,0.8)",
  pointerEvents: "none",
  zIndex: 1,
};

const labelFrame: CSSProperties = {
  position: "absolute",
  inset: 0,
  padding: LABEL_INSET,
  display: "flex",
  alignItems: "flex-start",
  zIndex: 2,
  pointerEvents: "none",
  boxSizing: "border-box",
};

const labelText: CSSProperties = {
  margin: 0,
  fontFamily: fontFamily.sans,
  fontSize: fontSize.body,
  fontWeight: fontWeight.regular,
  lineHeight: lineHeight.body,
  color: colors.textOnBrand,
};

const playButtonStyle: CSSProperties = {
  position: "absolute",
  left: "50%",
  top: "50%",
  zIndex: 3,
  transform: "translate(-50%, -50%)",
  width: 56,
  height: 56,
  borderRadius: "50%",
  border: "none",
  padding: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  backgroundColor: "rgba(0, 0, 0, 0.42)",
  color: colors.textOnBrand,
};

const playIcon: CSSProperties = {
  display: "block",
  marginLeft: 3,
};

function formatClock(t: number): string {
  if (!Number.isFinite(t) || t < 0) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export type HighlightOfTheDayHandle = {
  play: () => void;
  pause: () => void;
  resetToStart: () => void;
  /** Seek to a fraction of duration [0,1]. */
  seekToFraction: (fraction: number) => void;
  /** Jump to virtual “event” `index` of `eventCount` equal segments on the same file. */
  seekToEventIndex: (index: number, eventCount: number) => void;
};

export type HighlightOfTheDayProps = {
  videoSrc?: string;
  /** Top-left label (e.g. “Highlight of the day”, “Stress clips”). */
  title?: string;
  onPlayClick?: () => void;
  onVideoEnded?: () => void;
  style?: CSSProperties;
};

/**
 * Video hero with optional play (hidden while playing), scrubber, tap video to pause when playing.
 * @see Figma 129:262
 */
export const HighlightOfTheDay = forwardRef<HighlightOfTheDayHandle, HighlightOfTheDayProps>(
  function HighlightOfTheDay(
    {
      videoSrc = HIGHLIGHT_OF_THE_DAY_VIDEO_SRC,
      title = "Highlight of the day",
      onPlayClick,
      onVideoEnded,
      style,
    }: HighlightOfTheDayProps,
    ref,
  ) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [isScrubbing, setIsScrubbing] = useState(false);

    const safeDuration = duration > 0 ? duration : 1;
    const progress = (currentTime / safeDuration) * 100;

    const seekToFraction = useCallback((fraction: number) => {
      const el = videoRef.current;
      if (!el) return;
      const t = Math.min(1, Math.max(0, fraction)) * (el.duration || 0);
      if (Number.isFinite(t)) {
        el.currentTime = t;
        setCurrentTime(t);
      }
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        play: () => {
          void videoRef.current?.play();
        },
        pause: () => {
          videoRef.current?.pause();
        },
        resetToStart: () => {
          const el = videoRef.current;
          if (!el) return;
          el.pause();
          el.currentTime = 0;
          setCurrentTime(0);
        },
        seekToFraction,
        seekToEventIndex: (index: number, eventCount: number) => {
          if (eventCount <= 0) return;
          seekToFraction(index / eventCount);
        },
      }),
      [seekToFraction],
    );

    const handleToggle = useCallback(() => {
      const el = videoRef.current;
      if (!el) return;
      if (el.paused) {
        void el.play();
        onPlayClick?.();
      } else {
        el.pause();
      }
    }, [onPlayClick]);

    const handleVideoSurfaceClick = useCallback(() => {
      const el = videoRef.current;
      if (!el || el.paused) return;
      el.pause();
    }, []);

    const handleEnded = useCallback(() => {
      setIsPlaying(false);
      onVideoEnded?.();
    }, [onVideoEnded]);

    useEffect(() => {
      const el = videoRef.current;
      if (!el) return;
      const onTime = () => {
        if (!isScrubbing) setCurrentTime(el.currentTime);
      };
      const onMeta = () => {
        if (Number.isFinite(el.duration)) setDuration(el.duration);
      };
      const onPlay = () => setIsPlaying(true);
      const onPause = () => setIsPlaying(false);
      el.addEventListener("timeupdate", onTime);
      el.addEventListener("loadedmetadata", onMeta);
      el.addEventListener("durationchange", onMeta);
      el.addEventListener("play", onPlay);
      el.addEventListener("pause", onPause);
      onMeta();
      return () => {
        el.removeEventListener("timeupdate", onTime);
        el.removeEventListener("loadedmetadata", onMeta);
        el.removeEventListener("durationchange", onMeta);
        el.removeEventListener("play", onPlay);
        el.removeEventListener("pause", onPause);
      };
    }, [isScrubbing]);

    return (
      <div style={{ ...videoHighlightWrap, ...style }} data-figma-node="129:262">
        <div
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            borderRadius: 20,
            cursor: isPlaying ? "pointer" : "default",
          }}
          onClick={handleVideoSurfaceClick}
          role="presentation"
        >
          <video
            ref={videoRef}
            src={videoSrc}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              pointerEvents: "none",
            }}
            playsInline
            muted
            controls={false}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={handleEnded}
            aria-label={title}
          />
        </div>
        <div style={vignette} />
        <div style={labelFrame} aria-hidden>
          <p style={labelText}>{title}</p>
        </div>
        {!isPlaying ? (
          <button
            type="button"
            style={playButtonStyle}
            onClick={handleToggle}
            aria-label="Play video"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" style={playIcon} aria-hidden>
              <path fill="currentColor" d="M9 6.3v11.4L18 12 9 6.3Z" />
            </svg>
          </button>
        ) : null}

        <div
          style={getVideoHighlightTimelineBarStyles()}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <p style={getVideoHighlightTimeTextStyles()}>
            {formatClock(currentTime)} / {formatClock(duration || 0)}
          </p>
          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={progress}
            aria-label="Video position"
            style={{
              ...getVideoHighlightRangeInputStyles(),
              accentColor: colors.brandRegularYellow,
            }}
            onPointerDown={() => setIsScrubbing(true)}
            onPointerUp={() => setIsScrubbing(false)}
            onChange={(e) => {
              const p = Number(e.target.value) / 100;
              seekToFraction(p);
            }}
          />
        </div>
      </div>
    );
  },
);
