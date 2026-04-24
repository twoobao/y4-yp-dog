import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CreateAlbumCard } from "@/components/CreateAlbumCard";
import {
  getStressPageBackButtonStyles,
  getStressPageIconImgStyles,
  getStressPageTitleGroupStyles,
} from "./StressPage.styles";
import { getGalleryOverlayStyles } from "./GalleryPage.styles";
import { getGalleryRecentHeaderBarStyles } from "./GalleryRecentPage.styles";
import {
  GALLERY_PHOTO_DETAIL_LAYOUT,
  getGalleryPhotoDetailCapsuleIconButtonStyles,
  getGalleryPhotoDetailCapsuleIconStyles,
  getGalleryPhotoDetailCapsuleStyles,
  getGalleryPhotoDetailCarouselStyles,
  getGalleryPhotoDetailDateStyles,
  getGalleryPhotoDetailFrameStyles,
  getGalleryPhotoDetailImageStyles,
  getGalleryPhotoDetailPageRootStyles,
  getGalleryPhotoDetailSlideInnerStyles,
  getGalleryPhotoDetailSlideStyles,
  getGalleryPhotoDetailTimeStyles,
} from "./GalleryPhotoDetailPage.styles";

import arrowBackUrl from "../../svg icon/Property 1=arrow_back_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import shareUrl from "../../svg icon/Property 1=share_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import deleteUrl from "../../svg icon/Property 1=delete_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import moreHorizUrl from "../../svg icon/Property 1=more_horiz_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import reusableImageUrl from "../components/resuable image.png";

const { slideWidth, photoCount } = GALLERY_PHOTO_DETAIL_LAYOUT;

function clampIndex(n: number): number {
  if (Number.isNaN(n) || n < 0) return 0;
  return Math.min(photoCount - 1, n);
}

function formatPhotoMeta(index: number): { date: string; time: string } {
  const base = new Date(2026, 2, 5, 21, 20 + index);
  const dd = String(base.getDate()).padStart(2, "0");
  const mm = String(base.getMonth() + 1).padStart(2, "0");
  const yyyy = base.getFullYear();
  const hh = String(base.getHours()).padStart(2, "0");
  const min = String(base.getMinutes()).padStart(2, "0");
  return { date: `${dd}.${mm}.${yyyy}`, time: `${hh}:${min}` };
}

type YesNoKind = "delete" | "cover" | null;

/**
 * Figma 99:1344 — photo detail: same header bar as album, image @ x16 y287, pager, actions, yes/no dialogs.
 */
export function GalleryPhotoDetailPage() {
  const { photoId } = useParams<{ photoId: string }>();
  const navigate = useNavigate();
  const carouselRef = useRef<HTMLDivElement>(null);
  const programmaticScrollRef = useRef(false);
  const [yesNo, setYesNo] = useState<YesNoKind>(null);

  const activeIndex = useMemo(
    () => clampIndex(parseInt(photoId ?? "0", 10)),
    [photoId],
  );

  const meta = useMemo(() => formatPhotoMeta(activeIndex), [activeIndex]);

  useLayoutEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    programmaticScrollRef.current = true;
    el.scrollTo({ left: activeIndex * slideWidth, behavior: "auto" });
    const id = requestAnimationFrame(() => {
      programmaticScrollRef.current = false;
    });
    return () => cancelAnimationFrame(id);
  }, [activeIndex]);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    let timeoutId = 0;
    const onScroll = () => {
      if (programmaticScrollRef.current) return;
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        const i = Math.round(el.scrollLeft / slideWidth);
        const next = clampIndex(i);
        if (next !== activeIndex) {
          navigate(`/gallery/recent/photo/${next}`, { replace: true });
        }
      }, 64);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.clearTimeout(timeoutId);
    };
  }, [activeIndex, navigate]);

  const closeYesNo = useCallback(() => setYesNo(null), []);

  const confirmDelete = useCallback(() => {
    closeYesNo();
    navigate("/gallery/recent");
  }, [closeYesNo, navigate]);

  const confirmCover = useCallback(() => {
    closeYesNo();
  }, [closeYesNo]);

  const onShare = useCallback(() => {
    const url = reusableImageUrl;
    if (navigator.share) {
      void navigator.share({ title: "Photo", url }).catch(() => {});
    }
  }, []);

  const slideIndices = useMemo(
    () => Array.from({ length: photoCount }, (_, i) => i),
    [],
  );

  return (
    <main style={getGalleryPhotoDetailPageRootStyles()}>
      <div style={getGalleryPhotoDetailFrameStyles()} data-figma-node="99:1344">
        <header style={getGalleryRecentHeaderBarStyles()}>
          <div style={getStressPageTitleGroupStyles()}>
            <button
              type="button"
              style={getStressPageBackButtonStyles()}
              onClick={() => navigate("/gallery/recent")}
              aria-label="Back to album"
            >
              <img src={arrowBackUrl} alt="" aria-hidden style={getStressPageIconImgStyles()} />
            </button>
            <div>
              <p style={getGalleryPhotoDetailDateStyles()}>{meta.date}</p>
              <p style={getGalleryPhotoDetailTimeStyles()}>{meta.time}</p>
            </div>
          </div>
        </header>

        <div
          ref={carouselRef}
          className="gallery-recent-scroll gallery-photo-detail-carousel"
          style={getGalleryPhotoDetailCarouselStyles()}
          role="region"
          aria-label="Photo carousel"
        >
          {slideIndices.map((i) => (
            <div key={i} className="gallery-photo-detail-slide" style={getGalleryPhotoDetailSlideStyles()}>
              <div style={getGalleryPhotoDetailSlideInnerStyles()}>
                <img src={reusableImageUrl} alt="" style={getGalleryPhotoDetailImageStyles()} />
              </div>
            </div>
          ))}
        </div>

        <div style={getGalleryPhotoDetailCapsuleStyles()} role="toolbar" aria-label="Photo actions">
          <button type="button" style={getGalleryPhotoDetailCapsuleIconButtonStyles()} aria-label="Share" onClick={onShare}>
            <img src={shareUrl} alt="" aria-hidden style={getGalleryPhotoDetailCapsuleIconStyles()} />
          </button>
          <button
            type="button"
            style={getGalleryPhotoDetailCapsuleIconButtonStyles()}
            aria-label="Delete"
            onClick={() => setYesNo("delete")}
          >
            <img src={deleteUrl} alt="" aria-hidden style={getGalleryPhotoDetailCapsuleIconStyles()} />
          </button>
          <button
            type="button"
            style={getGalleryPhotoDetailCapsuleIconButtonStyles()}
            aria-label="More"
            onClick={() => setYesNo("cover")}
          >
            <img src={moreHorizUrl} alt="" aria-hidden style={getGalleryPhotoDetailCapsuleIconStyles()} />
          </button>
        </div>

        {yesNo ? (
          <div style={getGalleryOverlayStyles()} onClick={closeYesNo} role="presentation">
            <div onClick={(e) => e.stopPropagation()} role="presentation">
              {yesNo === "delete" ? (
                <CreateAlbumCard
                  variant="popUpYesNo"
                  galleryPrompt="Are you sure you want to delete this image?"
                  galleryDeclineLabel="No"
                  galleryConfirmLabel="Delete"
                  onGalleryNo={closeYesNo}
                  onGalleryAdd={confirmDelete}
                />
              ) : (
                <CreateAlbumCard
                  variant="popUpYesNo"
                  galleryPrompt="Set this image as the folder cover?"
                  galleryDeclineLabel="No"
                  galleryConfirmLabel="Set"
                  onGalleryNo={closeYesNo}
                  onGalleryAdd={confirmCover}
                />
              )}
            </div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
