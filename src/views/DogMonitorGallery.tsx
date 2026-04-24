import { CreateAlbumCard } from "@/components/CreateAlbumCard";
import { GalleryAlbumCard } from "@/components/GalleryAlbumCard";
import {
  getPageWrapperStyles,
  getHeaderStyles,
  getTitleStyles,
  getSubtitleStyles,
  getSectionStyles,
  getSectionTitleStyles,
  getGridStyles,
} from "./DogMonitorGallery.styles";

const DOG_IMAGES = {
  golden: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80",
  husky: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=600&q=80",
  pug: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&w=600&q=80",
  bulldog: "https://images.unsplash.com/photo-1517841905240-472988bad197?auto=format&fit=crop&w=600&q=80",
};

export function DogMonitorGallery() {
  return (
    <div style={getPageWrapperStyles()}>
      <header style={getHeaderStyles()}>
        <h1 style={getTitleStyles()}>Dog Monitor</h1>
        <p style={getSubtitleStyles()}>Keep an eye on your best friends</p>
      </header>

      <section style={getSectionStyles()}>
        <h2 style={getSectionTitleStyles()}>Setup New Camera</h2>
        <CreateAlbumCard />
      </section>

      <section style={getSectionStyles()}>
        <h2 style={getSectionTitleStyles()}>Active Feeds</h2>
        <div style={getGridStyles()}>
          <GalleryAlbumCard
            title="Recent Clips"
            photoCountLabel="42 new clips"
            imageSrc={DOG_IMAGES.golden}
            variant="default"
          />
          <GalleryAlbumCard
            title="Alerts"
            photoCountLabel="3 detected"
            imageSrc={DOG_IMAGES.husky}
            variant="alertTab"
          />
          <GalleryAlbumCard
            title="Kitchen"
            photoCountLabel="12h online"
            imageSrc={DOG_IMAGES.pug}
            variant="default"
          />
          <GalleryAlbumCard
            title="Backyard"
            photoCountLabel="Active"
            imageSrc={DOG_IMAGES.bulldog}
            variant="default"
          />
        </div>
      </section>
    </div>
  );
}
