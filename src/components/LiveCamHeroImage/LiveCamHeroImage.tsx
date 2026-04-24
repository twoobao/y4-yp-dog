import {
  getLiveCamHeroImageStyles,
  getLiveCamHeroImageWrapStyles,
} from "./LiveCamHeroImage.styles";

export type LiveCamHeroImageProps = {
  src: string;
  alt?: string;
};

export function LiveCamHeroImage({ src, alt = "Live camera preview" }: LiveCamHeroImageProps) {
  return (
    <div style={getLiveCamHeroImageWrapStyles()}>
      <img src={src} alt={alt} style={getLiveCamHeroImageStyles()} />
    </div>
  );
}
