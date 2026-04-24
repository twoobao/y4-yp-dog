import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";
import {
  getStressPageBackButtonStyles,
  getStressPageIconImgStyles,
  getStressPageTitleGroupStyles,
  getStressPageTitleTextStyles,
} from "./StressPage.styles";
import {
  getGalleryRecentDeleteFabPositionStyles,
  getGalleryRecentFrameStyles,
  getGalleryRecentHeaderBarStyles,
  getGalleryRecentHeroImgStyles,
  getGalleryRecentHeroStyles,
  getGalleryRecentPageRootStyles,
  getGalleryRecentScrollAreaStyles,
} from "./GalleryRecentPage.styles";
import { GalleryRecentGrid, type GalleryRecentCellModel } from "./GalleryRecentGrid";

import arrowBackUrl from "../../svg icon/Property 1=arrow_back_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import reusableImageUrl from "../components/resuable image.png";

const SELECT_GRID_SEED: readonly (readonly GalleryRecentCellModel[])[] = [
  [{ selection: "unselected" }, { selection: "unselected" }, { selection: "unselected" }],
  [{ selection: "unselected" }, { selection: "unselected" }, { selection: "unselected" }],
  [{ selection: "unselected" }, { selection: "unselected" }, { selection: "unselected" }],
  [{ selection: "unselected" }, { selection: "unselected" }, { selection: "unselected" }],
  [{}, {}, {}],
  [{}, {}, {}],
];

function cloneInitialCells(): GalleryRecentCellModel[] {
  let i = 0;
  return SELECT_GRID_SEED.flatMap((row) =>
    row.map((cell) => ({
      id: `recent-${i++}`,
      ...cell,
      selection:
        cell.selection !== undefined
          ? cell.selection
          : "unselected",
    })),
  );
}

/**
 * Figma 96:1140 — Recent select: toggle selection, delete removes items and reflows the grid.
 */
export function GalleryRecentSelectPage() {
  const navigate = useNavigate();
  const [cells, setCells] = useState<GalleryRecentCellModel[]>(() => cloneInitialCells());

  const hasSelected = useMemo(
    () => cells.some((c) => c.selection === "selected"),
    [cells],
  );

  const onCellClick = useCallback((cellIndex: number) => {
    setCells((prev) => {
      if (cellIndex < 0 || cellIndex >= prev.length) return prev;
      const next = prev.map((c) => ({ ...c }));
      const cell = next[cellIndex];
      if (!cell) return prev;
      if (cell.selection === "selected") {
        cell.selection = "unselected";
      } else if (cell.selection === "unselected") {
        cell.selection = "selected";
      } else {
        cell.selection = "selected";
      }
      return next;
    });
  }, []);

  const onDelete = useCallback(() => {
    setCells((prev) => prev.filter((c) => c.selection !== "selected"));
  }, []);

  const onDoneSelect = useCallback(() => {
    navigate("/gallery/recent");
  }, [navigate]);

  return (
    <main style={getGalleryRecentPageRootStyles()}>
      <div style={getGalleryRecentFrameStyles("hero")} data-figma-node="96:1140">
        <div style={getGalleryRecentHeroStyles()}>
          <img src={reusableImageUrl} alt="" style={getGalleryRecentHeroImgStyles()} />
        </div>

        <header style={getGalleryRecentHeaderBarStyles()}>
          <div style={getStressPageTitleGroupStyles()}>
            <button
              type="button"
              style={getStressPageBackButtonStyles()}
              onClick={() => navigate("/")}
              aria-label="Back to gallery"
            >
              <img src={arrowBackUrl} alt="" aria-hidden style={getStressPageIconImgStyles()} />
            </button>
            <h1 style={getStressPageTitleTextStyles()}>Gallery</h1>
          </div>
          <Button
            kind="pill-text"
            pill={hasSelected ? "alertDanger" : "alertLight"}
            type="button"
            onClick={onDoneSelect}
          >
            Select
          </Button>
        </header>

        <div
          className="gallery-recent-scroll"
          style={getGalleryRecentScrollAreaStyles()}
          role="region"
          aria-label="Select photos"
        >
          <GalleryRecentGrid
            imageSrc={reusableImageUrl}
            cells={cells}
            onCellClick={onCellClick}
          />
        </div>

        <Button
          kind="icon-circle"
          tone="danger"
          icon="delete"
          type="button"
          aria-label="Delete selected"
          disabled={!hasSelected}
          onClick={onDelete}
          style={getGalleryRecentDeleteFabPositionStyles()}
        />
      </div>
    </main>
  );
}
