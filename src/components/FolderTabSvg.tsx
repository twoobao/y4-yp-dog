import { colors } from "@/theme";

type FolderTabSvgProps = {
  /** Tab surface color (add-album: white; gallery tray: brand yellow or alert red). */
  fill?: string;
  /** Pixel width, or e.g. `"100%"` to fill a flex tab column (stretched like gallery caps). */
  width?: number | string;
};

/**
 * Shared folder-tab shape — default 264×41; stretch for wider cards or per-tab columns.
 */
export function FolderTabSvg({ fill = colors.white, width = 264 }: FolderTabSvgProps) {
  const isPct = typeof width === "string";
  const num = !isPct ? (width as number) : undefined;
  const stretch = isPct || num !== 264;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={num}
      height={41}
      viewBox="0 0 264 41"
      preserveAspectRatio={stretch ? "none" : "xMidYMid meet"}
      fill="none"
      aria-hidden
      style={
        isPct
          ? { width: width as string, height: 41, display: "block" }
          : undefined
      }
    >
      <path
        d="M0 16.3014C0 6.65594 10.2292 0.000510944 14.6146 0.000219808C19 -7.13273e-05 18.3802 -3.46245e-05 40.1901 0.000219808C62 0.000474241 69.876 22.2291 69.876 22.2291H245.229C255.596 22.2291 264 30.6332 264 41.0002H0V16.3014Z"
        fill={fill}
      />
    </svg>
  );
}
