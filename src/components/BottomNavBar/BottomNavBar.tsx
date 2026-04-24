import type { ReactNode } from "react";
import {
  getBottomNavContainerStyles,
  getBottomNavIconStyles,
  getBottomNavItemStyles,
} from "./BottomNavBar.styles";

import photoAlbumIconUrl from "../../../svg icon/Property 1=photo_album_48dp_C9CBE0_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import liveTvIconUrl from "../../../svg icon/Property 1=live_tv_48dp_C9CBE0_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import analyticsIconUrl from "../../../svg icon/Property 1=analytics_48dp_C9CBE0_FILL0_wght400_GRAD0_opsz48 1.svg?url";
import contactsIconUrl from "../../../svg icon/Property 1=contacts_product_48dp_C9CBE0_FILL0_wght700_GRAD0_opsz48 1.svg?url";

export type BottomNavItemKey = "album" | "live" | "analytics" | "contacts";

type BottomNavBarProps = {
  activeItem: BottomNavItemKey;
  onSelect?: (item: BottomNavItemKey) => void;
};

type NavItemConfig = {
  key: BottomNavItemKey;
  label: string;
  iconSrc: string;
};

const navItems: NavItemConfig[] = [
  { key: "album", label: "Album", iconSrc: photoAlbumIconUrl },
  { key: "live", label: "Live TV", iconSrc: liveTvIconUrl },
  { key: "analytics", label: "Analytics", iconSrc: analyticsIconUrl },
  { key: "contacts", label: "Contacts", iconSrc: contactsIconUrl },
];

function renderNavButton(
  item: NavItemConfig,
  isActive: boolean,
  onSelect?: (item: BottomNavItemKey) => void,
): ReactNode {
  const isInteractive = typeof onSelect === "function";

  return (
    <button
      key={item.key}
      type="button"
      style={getBottomNavItemStyles(isInteractive)}
      aria-label={item.label}
      aria-current={isActive ? "page" : undefined}
      onClick={isInteractive ? () => onSelect(item.key) : undefined}
    >
      <img src={item.iconSrc} alt="" aria-hidden style={getBottomNavIconStyles(isActive)} />
    </button>
  );
}

export function BottomNavBar({ activeItem, onSelect }: BottomNavBarProps) {
  return (
    <nav style={getBottomNavContainerStyles()} aria-label="Primary">
      {navItems.map((item) => renderNavButton(item, activeItem === item.key, onSelect))}
    </nav>
  );
}
