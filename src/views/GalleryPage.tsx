import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";
import { PetNameDropdown } from "@/components/PetNameDropdown";
import { CreateAlbumCard } from "@/components/CreateAlbumCard";
import { GalleryAlbumCard } from "@/components/GalleryAlbumCard";
import type { GalleryAlbumCardVariant } from "@/components/GalleryAlbumCard";
import {
  getGalleryFabStyles,
  getGalleryFilterRowStyles,
  getGalleryHeaderStyles,
  getGalleryOverlayStyles,
  getGalleryPageStyles,
  getGalleryPhoneFrameStyles,
  getGalleryRailTrackStyles,
  getGalleryRailViewportStyles,
  getGalleryTitleStyles,
} from "./GalleryPage.styles";

import reusableImageUrl from "../components/resuable image.png";

type AlbumItem = {
  id: number;
  title: string;
  photoCountLabel: string;
  variant: GalleryAlbumCardVariant;
};

const INITIAL_ALBUMS: AlbumItem[] = [
  { id: 1, title: "Recent", photoCountLabel: "127 photos", variant: "default" },
  { id: 2, title: "Funny", photoCountLabel: "127 photos", variant: "default" },
  { id: 3, title: "Bark", photoCountLabel: "127 photos", variant: "alertTab" },
  { id: 4, title: "Eat", photoCountLabel: "127 photos", variant: "alertTab" },
];

export function GalleryPage() {
  const navigate = useNavigate();
  const [albums, setAlbums] = useState<AlbumItem[]>(INITIAL_ALBUMS);
  const [isAddOverlayOpen, setIsAddOverlayOpen] = useState(false);
  const [alertFilterActive, setAlertFilterActive] = useState(false);

  const visibleAlbums = alertFilterActive
    ? albums.filter((a) => a.variant === "alertTab")
    : albums;

  function handleAdd({ title, isAlert }: { title: string; isAlert: boolean }) {
    setAlbums((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        photoCountLabel: "0 photos",
        variant: isAlert ? "alertTab" : "default",
      },
    ]);
    setIsAddOverlayOpen(false);
  }

  return (
    <main style={getGalleryPageStyles()}>
      <div style={getGalleryPhoneFrameStyles()}>
        <header style={getGalleryHeaderStyles()}>
          <h1 style={getGalleryTitleStyles()}>Gallery</h1>
          <PetNameDropdown />
        </header>

        <div style={getGalleryFilterRowStyles()}>
          <Button
            kind="pill-text"
            pill={alertFilterActive ? "alertDanger" : "alertOutline"}
            onClick={() => setAlertFilterActive((v) => !v)}
          >
            Alert
          </Button>
        </div>

        <section style={getGalleryRailViewportStyles()} aria-label="Gallery albums">
          <div style={getGalleryRailTrackStyles()}>
            {visibleAlbums.map((item) => (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`Open album ${item.title}`}
                onClick={() => navigate("/gallery/recent")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigate("/gallery/recent");
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <GalleryAlbumCard
                  title={item.title}
                  photoCountLabel={item.photoCountLabel}
                  variant={item.variant}
                  imageSrc={reusableImageUrl}
                />
              </div>
            ))}
          </div>
        </section>

        <Button
          kind="icon-circle"
          tone="primary"
          icon="add"
          aria-label="Add album"
          style={getGalleryFabStyles()}
          onClick={() => setIsAddOverlayOpen(true)}
        />

        {isAddOverlayOpen ? (
          <div
            style={getGalleryOverlayStyles()}
            onClick={() => setIsAddOverlayOpen(false)}
            role="presentation"
          >
            <div
              onClick={(event) => {
                event.stopPropagation();
              }}
              role="presentation"
            >
              <CreateAlbumCard onAdd={handleAdd} />
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
