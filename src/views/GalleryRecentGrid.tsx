import type { CSSProperties } from "react";
import {
  getGalleryRecentAddGlyphStyles,
  getGalleryRecentAddOverlayStyles,
  getGalleryRecentCheckBadgeStyles,
  getGalleryRecentCheckIconStyles,
  getGalleryRecentGridColumnStyles,
  getGalleryRecentGridFillerStyles,
  getGalleryRecentGridRowStyles,
  getGalleryRecentThumbCellStyles,
  getGalleryRecentThumbImgStyles,
  getGalleryRecentTrashCircleStyles,
  getGalleryRecentTrashIconStyles,
  getGalleryRecentTrashOverlayStyles,
} from "./GalleryRecentPage.styles";

import checkIconUrl from "../../svg icon/Property 1=check_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import deleteIconUrl from "../../svg icon/Property 1=delete_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";

export type GalleryRecentCellModel = {
  /** Stable key when cells reflow after delete */
  id?: string;
  /** Cell shows “add from gallery” overlay (Figma browse). */
  addOverlay?: boolean;
  /** Cell shows centered trash action (Figma select). */
  trashOverlay?: boolean;
  /** Selection check badge (select mode). */
  selection?: "selected" | "unselected" | "none";
};

function chunkIntoRows<T>(items: readonly T[], columns: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += columns) {
    rows.push(items.slice(i, i + columns) as T[]);
  }
  return rows;
}

type GalleryRecentGridProps = {
  imageSrc: string;
  cells: readonly GalleryRecentCellModel[];
  scrollClassName?: string;
  style?: CSSProperties;
  onCellClick?: (cellIndex: number) => void;
  /** When `onCellClick` is set, limit which cells are clickable (default: all). */
  isCellInteractive?: (cellIndex: number, cell: GalleryRecentCellModel) => boolean;
};

export function GalleryRecentGrid({
  imageSrc,
  cells,
  scrollClassName,
  style,
  onCellClick,
  isCellInteractive,
}: GalleryRecentGridProps) {
  const hasClickHandler = typeof onCellClick === "function";
  const rows = chunkIntoRows(cells, 3);
  let flatCellIndex = 0;

  return (
    <div className={scrollClassName} style={{ ...getGalleryRecentGridColumnStyles(), ...style }}>
      {rows.map((row, rowIndex) => {
        const slots: (GalleryRecentCellModel | null)[] = [...row];
        while (slots.length < 3) {
          slots.push(null);
        }
        return (
          <div key={`row-${rowIndex}`} style={getGalleryRecentGridRowStyles()}>
            {slots.map((cell, colIndex) => {
              if (cell === null) {
                return (
                  <div
                    key={`filler-${rowIndex}-${colIndex}`}
                    style={getGalleryRecentGridFillerStyles()}
                    aria-hidden
                  />
                );
              }
              const cellIndex = flatCellIndex;
              flatCellIndex += 1;
              const cellInteractive =
                hasClickHandler && (isCellInteractive?.(cellIndex, cell) ?? true);
              const key = cell.id ?? `cell-${cellIndex}`;
              return (
                <div
                  key={key}
                  style={getGalleryRecentThumbCellStyles(cellInteractive)}
                  onClick={cellInteractive ? () => onCellClick!(cellIndex) : undefined}
                  onKeyDown={
                    cellInteractive
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onCellClick!(cellIndex);
                          }
                        }
                      : undefined
                  }
                  role={cellInteractive ? "button" : undefined}
                  tabIndex={cellInteractive ? 0 : undefined}
                >
                  <img src={imageSrc} alt="" style={getGalleryRecentThumbImgStyles()} />
                  {cell.addOverlay ? (
                    <div style={getGalleryRecentAddOverlayStyles()} aria-hidden>
                      <span style={getGalleryRecentAddGlyphStyles()}>+</span>
                    </div>
                  ) : null}
                  {cell.trashOverlay ? (
                    <div style={getGalleryRecentTrashOverlayStyles()} aria-hidden>
                      <div style={getGalleryRecentTrashCircleStyles()}>
                        <img src={deleteIconUrl} alt="" aria-hidden style={getGalleryRecentTrashIconStyles()} />
                      </div>
                    </div>
                  ) : null}
                  {cell.selection && cell.selection !== "none" ? (
                    <div
                      style={getGalleryRecentCheckBadgeStyles(cell.selection === "selected")}
                      aria-hidden
                    >
                      <img
                        src={checkIconUrl}
                        alt=""
                        style={getGalleryRecentCheckIconStyles(cell.selection === "selected")}
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
