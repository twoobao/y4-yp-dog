import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";
import { colors } from "@/theme";
import {
  buttonReset,
  getGalleryTagContainerStyles,
  getGalleryTagLabelStyles,
  getIconCapsuleContainerStyles,
  getIconCapsuleGlyphStyles,
  getIconCircleContainerStyles,
  getIconCircleGlyphStyles,
  getPillTextContainerStyles,
  getPillTextLabelStyles,
  getPillTextTrailingIconStyles,
  getPillTextTrailingIconWrapStyles,
  type PillTextVariant,
} from "./Button.styles";

import micUrl from "../../../svg icon/Property 1=mic.svg?url";
import deleteUrl from "../../../svg icon/Property 1=delete_48dp_634811_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import cameraUrl from "../../../svg icon/Property 1=photo_camera_48dp_C9CBE0_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import addUrl from "../../../svg icon/Property 1=add_48dp_E3E3E3_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import chevronForwardUrl from "../../../svg icon/Property 1=chevron_forward_48dp_C9CBE0_FILL0_wght700_GRAD0_opsz48 1.svg?url";

const iconSrc = {
  mic: micUrl,
  delete: deleteUrl,
  camera: cameraUrl,
  add: addUrl,
} as const;

export type IconCircleProps = {
  kind: "icon-circle";
  tone: "primary" | "danger";
  icon: keyof typeof iconSrc;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export type IconCapsuleProps = {
  kind: "icon-capsule";
  /** Figma “muliple button” — three mic glyphs */
  layout: "triple-mic";
} & ButtonHTMLAttributes<HTMLButtonElement>;

export type PillTextProps = {
  kind: "pill-text";
  pill: PillTextVariant;
  children?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export type GalleryTagProps = {
  kind: "gallery-tag";
  children: string;
  style?: CSSProperties;
  className?: string;
};

export type ButtonProps =
  | IconCircleProps
  | IconCapsuleProps
  | PillTextProps
  | GalleryTagProps;

const pillDefaultLabel: Record<PillTextVariant, ReactNode> = {
  add: "Add",
  alertOutline: "Alert",
  alertOutlineSm: "Alert",
  alertDanger: "Alert",
  alertLight: "Alert",
  alertAlbumTitle: "Alert",
  dropdownButton: "Bjrorn",
};

export function Button(props: ButtonProps) {
  if (props.kind === "gallery-tag") {
    const { kind: _k, children, style, className, ...rest } = props;
    return (
      <div
        className={className}
        style={{ ...getGalleryTagContainerStyles(), ...style }}
        {...rest}
      >
        <p style={getGalleryTagLabelStyles()}>{children}</p>
      </div>
    );
  }

  if (props.kind === "pill-text") {
    const {
      kind: _k,
      pill,
      children,
      style,
      className,
      type = "button",
      ...rest
    } = props;
    return (
      <button
        type={type}
        className={className}
        style={{
          ...getPillTextContainerStyles(pill),
          ...style,
        }}
        {...rest}
      >
        <span style={getPillTextLabelStyles(pill)}>
          {children ?? pillDefaultLabel[pill]}
        </span>
        {pill === "dropdownButton" ? (
          <span style={getPillTextTrailingIconWrapStyles(pill)} aria-hidden>
            <img
              src={chevronForwardUrl}
              alt=""
              aria-hidden
              style={getPillTextTrailingIconStyles(pill)}
            />
          </span>
        ) : null}
      </button>
    );
  }

  if (props.kind === "icon-capsule") {
    const { kind: _k, layout: _l, style, className, type = "button", ...rest } =
      props;
    return (
      <button
        type={type}
        className={className}
        style={{ ...getIconCapsuleContainerStyles(), ...style }}
        {...rest}
      >
        <img
          src={iconSrc.mic}
          alt=""
          aria-hidden
          style={getIconCapsuleGlyphStyles()}
        />
        <img
          src={iconSrc.mic}
          alt=""
          aria-hidden
          style={getIconCapsuleGlyphStyles()}
        />
        <img
          src={iconSrc.mic}
          alt=""
          aria-hidden
          style={getIconCapsuleGlyphStyles()}
        />
      </button>
    );
  }

  const {
    kind: _k,
    tone,
    icon,
    style,
    className,
    type = "button",
    ...rest
  } = props;

  /** Icon artboard inside the 64×64 circle control (Figma uses 36dp glyphs). */
  const glyphSize = 36;

  const addGlyphMaskStyle: CSSProperties =
    icon === "add"
      ? {
          width: glyphSize,
          height: glyphSize,
          flexShrink: 0,
          backgroundColor: colors.textHierarchy3,
          WebkitMaskImage: `url(${iconSrc.add})`,
          WebkitMaskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskImage: `url(${iconSrc.add})`,
          maskSize: "contain",
          maskRepeat: "no-repeat",
          maskPosition: "center",
        }
      : {};

  return (
    <button
      type={type}
      className={className}
      style={{ ...getIconCircleContainerStyles(tone), ...style }}
      {...rest}
    >
      {icon === "add" ? (
        <span aria-hidden style={addGlyphMaskStyle} />
      ) : (
        <img
          src={iconSrc[icon]}
          alt=""
          aria-hidden
          style={getIconCircleGlyphStyles(glyphSize, true)}
        />
      )}
    </button>
  );
}

/** Re-export reset for composite layouts (e.g. joystick wrappers). */
export { buttonReset };
