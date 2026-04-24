import type { CSSProperties } from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";

const W = 390;
const PHONE_H = 844;

/** Figma 99:1344 — horizontal paging + image inset. */
export const GALLERY_PHOTO_DETAIL_LAYOUT = {
  slideWidth: W,
  imageTop: 287,
  imageLeft: 16,
  imageWidth: 355,
  imageHeight: 200,
  /** Match browse grid cell count. */
  photoCount: 18,
  /** Space below carousel for capsule + nav. */
  carouselBottomInset: 150,
} as const;

export function getGalleryPhotoDetailPageRootStyles(): CSSProperties {
  return {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: colors.surfaceDark,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
  };
}

/** Figma 99:1344 — iPhone 13 & 14 - 32 (single photo). */
export function getGalleryPhotoDetailFrameStyles(): CSSProperties {
  return {
    width: W,
    height: PHONE_H,
    backgroundColor: colors.background,
    position: "relative",
    overflow: "hidden",
    boxSizing: "border-box",
    border: `1px solid ${colors.black}`,
  };
}

/** Horizontal snap scroll: one full-width “page” per photo. */
export function getGalleryPhotoDetailCarouselStyles(): CSSProperties {
  return {
    position: "absolute",
    left: 0,
    right: 0,
    top: GALLERY_PHOTO_DETAIL_LAYOUT.imageTop,
    bottom: GALLERY_PHOTO_DETAIL_LAYOUT.carouselBottomInset,
    display: "flex",
    flexDirection: "row",
    overflowX: "auto",
    overflowY: "hidden",
    scrollSnapType: "x mandatory",
    WebkitOverflowScrolling: "touch",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
    boxSizing: "border-box",
  };
}

export function getGalleryPhotoDetailSlideStyles(): CSSProperties {
  return {
    flex: `0 0 ${GALLERY_PHOTO_DETAIL_LAYOUT.slideWidth}px`,
    width: GALLERY_PHOTO_DETAIL_LAYOUT.slideWidth,
    height: "100%",
    scrollSnapAlign: "start",
    scrollSnapStop: "always",
    boxSizing: "border-box",
  };
}

export function getGalleryPhotoDetailSlideInnerStyles(): CSSProperties {
  return {
    paddingLeft: GALLERY_PHOTO_DETAIL_LAYOUT.imageLeft,
    height: "100%",
    boxSizing: "border-box",
  };
}

export function getGalleryPhotoDetailImageStyles(): CSSProperties {
  return {
    width: GALLERY_PHOTO_DETAIL_LAYOUT.imageWidth,
    height: GALLERY_PHOTO_DETAIL_LAYOUT.imageHeight,
    objectFit: "cover",
    display: "block",
    borderRadius: 10,
  };
}

export function getGalleryPhotoDetailDateStyles(): CSSProperties {
  return {
    margin: 0,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.subheading,
    lineHeight: 1.2,
    fontWeight: fontWeight.bold,
    color: colors.textHierarchy1,
  };
}

export function getGalleryPhotoDetailTimeStyles(): CSSProperties {
  return {
    margin: 0,
    marginTop: 2,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    fontWeight: fontWeight.regular,
    color: colors.textHierarchy3,
  };
}

/** Figma 337:314 — yellow capsule, three actions. */
export function getGalleryPhotoDetailCapsuleStyles(): CSSProperties {
  return {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    bottom: 100,
    width: 171,
    height: 44,
    borderRadius: 36,
    backgroundColor: colors.brandRegularYellow,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 10,
    paddingBottom: 10,
    boxSizing: "border-box",
    zIndex: 5,
  };
}

export function getGalleryPhotoDetailCapsuleIconButtonStyles(): CSSProperties {
  return {
    width: 24,
    height: 24,
    padding: 0,
    margin: 0,
    border: "none",
    background: "transparent",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  };
}

export function getGalleryPhotoDetailCapsuleIconStyles(): CSSProperties {
  return {
    width: 24,
    height: 24,
    display: "block",
    objectFit: "contain",
    filter: "brightness(0) invert(1)",
  };
}
