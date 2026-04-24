import type { CSSProperties } from "react";
import { FolderTabSvg } from "@/components/FolderTabSvg";
import { Button } from "@/components/Button";
import { colors } from "@/theme";
import {
  getFooterInnerStyles,
  getFooterStackStyles,
  getImageAreaStyles,
  getImageStyles,
  getRootStyles,
  getTabHostStyles,
  getTabSvgWrapperStyles,
  getTitleStyles,
  getYellowPanelStyles,
} from "./GalleryAlbumCard.styles";

export type GalleryAlbumCardVariant = "default" | "alertTab";

export type GalleryAlbumCardProps = {
  /** `default` — yellow tab (Figma “not alert”); `alertTab` — red tab (Figma “true alert”) */
  variant?: GalleryAlbumCardVariant;
  title?: string;
  photoCountLabel?: string;
  /** Cover image URL */
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  style?: CSSProperties;
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=528&q=80";

/**
 * Figma · node 305:326 — gallery card: hero image, folder tab, yellow tray,
 * folder tab (`FolderTabSvg` + theme fills), title + photo count (`Button` gallery-tag).
 */
export function GalleryAlbumCard({
  variant = "default",
  title = "Recent",
  photoCountLabel = "127 photos",
  imageSrc = DEFAULT_IMAGE,
  imageAlt = "Album cover",
  className,
  style,
}: GalleryAlbumCardProps) {
  const tabFill =
    variant === "alertTab"
      ? colors.emergencyRed
      : colors.brandRegularYellow;

  return (
    <article
      className={className}
      style={{ ...getRootStyles(), ...style }}
      aria-label={title}
    >
      <div style={getImageAreaStyles()}>
        <img src={imageSrc} alt={imageAlt} style={getImageStyles()} />
      </div>

      <div style={getFooterStackStyles()}>
        <div style={getTabHostStyles()} aria-hidden="true">
          <span style={getTabSvgWrapperStyles()}>
            <FolderTabSvg fill={tabFill} />
          </span>
        </div>
        <div style={getYellowPanelStyles()}>
          <div style={getFooterInnerStyles()}>
            <h2 style={getTitleStyles()}>{title}</h2>
            <Button kind="gallery-tag">{photoCountLabel}</Button>
          </div>
        </div>
      </div>
    </article>
  );
}
