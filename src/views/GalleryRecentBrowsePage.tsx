import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";
import { CreateAlbumCard } from "@/components/CreateAlbumCard";
import {
  getStressPageBackButtonStyles,
  getStressPageIconImgStyles,
  getStressPageTitleGroupStyles,
  getStressPageTitleTextStyles,
} from "./StressPage.styles";
import { getGalleryFabStyles, getGalleryOverlayStyles } from "./GalleryPage.styles";
import {
  getGalleryRecentAddFabPositionStyles,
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

const BROWSE_GRID: readonly (readonly GalleryRecentCellModel[])[] = [
  [{}, {}, {}],
  [{}, {}, {}],
  [{}, {}, {}],
  [{}, {}, {}],
  [{}, {}, {}],
  [{}, {}, {}],
];

const BROWSE_CELLS: GalleryRecentCellModel[] = BROWSE_GRID.flatMap((row, rowIndex) =>
  row.map((cell, colIndex) => ({
    ...cell,
    id: `browse-${rowIndex}-${colIndex}`,
  })),
);

/**
 * Figma 96:1139 — Recent album: hero, grid, Add FAB @ 30,636 opens yes/no popup (single Add control).
 */
export function GalleryRecentBrowsePage() {
  const navigate = useNavigate();
  const [yesNoOpen, setYesNoOpen] = useState(false);

  const openYesNo = useCallback(() => setYesNoOpen(true), []);
  const closeYesNo = useCallback(() => setYesNoOpen(false), []);

  const onPhotoCellClick = useCallback(
    (cellIndex: number) => {
      navigate(`/gallery/recent/photo/${cellIndex}`);
    },
    [navigate],
  );

  return (
    <main style={getGalleryRecentPageRootStyles()}>
      <div style={getGalleryRecentFrameStyles("hero")} data-figma-node="96:1139">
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
            pill="alertLight"
            type="button"
            onClick={() => navigate("/gallery/recent/select")}
          >
            Select
          </Button>
        </header>

        <div
          className="gallery-recent-scroll"
          style={getGalleryRecentScrollAreaStyles()}
          role="region"
          aria-label="Album photos"
        >
          <GalleryRecentGrid
            imageSrc={reusableImageUrl}
            cells={BROWSE_CELLS}
            onCellClick={onPhotoCellClick}
          />
        </div>

        <Button
          kind="icon-circle"
          tone="primary"
          icon="add"
          type="button"
          aria-label="Add"
          onClick={openYesNo}
          style={{
            ...getGalleryFabStyles(),
            ...getGalleryRecentAddFabPositionStyles(),
          }}
        />
      </div>

      {yesNoOpen ? (
        <div style={getGalleryOverlayStyles()} onClick={closeYesNo} role="presentation">
          <div onClick={(e) => e.stopPropagation()} role="presentation">
            <CreateAlbumCard
              variant="popUpYesNo"
              onGalleryNo={closeYesNo}
              onGalleryAdd={() => {
                closeYesNo();
              }}
            />
          </div>
        </div>
      ) : null}
    </main>
  );
}
