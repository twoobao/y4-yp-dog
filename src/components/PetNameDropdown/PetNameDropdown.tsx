import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { colors, fontFamily, fontSize, fontWeight, lineHeight } from "@/theme";
import {
  buttonReset,
  getPillTextContainerStyles,
  getPillTextLabelStyles,
  getPillTextTrailingIconStyles,
  getPillTextTrailingIconWrapStyles,
} from "@/components/Button/Button.styles";

import chevronForwardUrl from "../../../svg icon/Property 1=chevron_forward_48dp_C9CBE0_FILL0_wght700_GRAD0_opsz48 1.svg?url";

const DEFAULT_NAME = "Bjrorn";
const DEFAULT_OPTIONS = ["Noah", "Jayden"] as const;

function getMenuStyles(): CSSProperties {
  return {
    position: "absolute",
    right: 0,
    top: "calc(100% + 6px)",
    minWidth: "100%",
    backgroundColor: colors.white,
    border: `1px solid ${colors.textHierarchy4}`,
    borderRadius: 12,
    boxShadow: "0 8px 24px rgba(36, 36, 36, 0.12)",
    zIndex: 50,
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    boxSizing: "border-box",
  };
}

function getMenuItemStyles(): CSSProperties {
  return {
    ...buttonReset,
    display: "block",
    width: "100%",
    textAlign: "left",
    padding: "10px 12px",
    borderRadius: 0,
    backgroundColor: colors.white,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.body,
    color: colors.textHierarchy2,
    cursor: "pointer",
    boxSizing: "border-box",
  };
}

function getMenuSeparatorStyles(): CSSProperties {
  return {
    height: 1,
    margin: 0,
    border: "none",
    backgroundColor: colors.textHierarchy4,
    flexShrink: 0,
  };
}

type PetNameDropdownProps = {
  /** Shown before any option is chosen from the list. */
  defaultLabel?: string;
  /** Options shown when the control is open (excludes default unless included). */
  options?: readonly string[];
  className?: string;
  style?: CSSProperties;
};

/**
 * Gallery / Analytics header: name pill with Noah & Jayden (default “Bjrorn”).
 */
export function PetNameDropdown({
  defaultLabel = DEFAULT_NAME,
  options = DEFAULT_OPTIONS,
  className,
  style,
}: PetNameDropdownProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(defaultLabel);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const el = rootRef.current;
      if (el && !el.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const toggle = useCallback(() => setOpen((v) => !v), []);

  const pick = useCallback((name: string) => {
    setSelected(name);
    setOpen(false);
  }, []);

  return (
    <div
      ref={rootRef}
      className={className}
      style={{ position: "relative", width: "fit-content", ...style }}
    >
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        style={{
          ...getPillTextContainerStyles("dropdownButton"),
        }}
        onClick={toggle}
      >
        <span style={getPillTextLabelStyles("dropdownButton")}>{selected}</span>
        <span style={getPillTextTrailingIconWrapStyles("dropdownButton")} aria-hidden>
          <img
            src={chevronForwardUrl}
            alt=""
            aria-hidden
            style={{
              ...getPillTextTrailingIconStyles("dropdownButton"),
              // Asset points down; 180° when open so it flips up.
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.15s ease",
            }}
          />
        </span>
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label="Choose name"
          style={{ ...getMenuStyles(), margin: 0, listStyle: "none" }}
        >
          {options.map((name, index) => (
            <li key={name} role="presentation">
              {index > 0 ? <div style={getMenuSeparatorStyles()} aria-hidden /> : null}
              <button
                type="button"
                role="option"
                aria-selected={selected === name}
                style={getMenuItemStyles()}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(name)}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
