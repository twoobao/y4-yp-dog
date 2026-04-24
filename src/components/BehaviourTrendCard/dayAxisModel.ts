/**
 * Day chart (0–24h) horizontal mapping and tick selection for a linear time axis.
 * 6h marks (0,6,12,18) are evenly spaced in pixels. “Now” can sit closer to 18:00;
 * we still show the last 6h mark before when they’d overlap, but hide midnight when
 * it would collide with “now” near 0:00, or a mark when the pixel gap is too small.
 */

export const G_LEFT = 48;
export const G_RIGHT = 326;
export const G_W = G_RIGHT - G_LEFT;

const MIN_SIX_PX = 20;

export function hourToX(fractionalHour: number): number {
  return G_LEFT + (fractionalHour / 24) * G_W;
}

function lastSixBlockHour(nowH: number): 0 | 6 | 12 | 18 {
  const s = 6 * Math.max(0, Math.min(3, Math.floor((nowH - 1e-4) / 6)));
  return s as 0 | 6 | 12 | 18;
}

/**
 * When “now” follows the most recent 6h tick by &lt; ~4h, we always keep both
 * (e.g. 18 + 20:00) even if pixel distance is &lt; MIN_SIX_PX.
 * Never pairs midnight with “now” in that way; small hours use pixel gating only.
 */
function isAdjacentToLastSixBlock(
  h: 0 | 6 | 12 | 18,
  nowH: number,
): boolean {
  const last = lastSixBlockHour(nowH);
  if (h !== last) {
    return false;
  }
  if (last < 6) {
    return false;
  }
  return nowH - h < 3.75;
}

/** @returns 6h tick positions for the bottom axis (no “now” label — the yellow line is enough). */
export function getDayXAxisItems(now: Date): {
  sixTicks: { h: 0 | 6 | 12 | 18; x: number; text: string }[];
} {
  const m = now.getMinutes() + now.getSeconds() / 60;
  const nowH = now.getHours() + m / 60;
  const nowX = hourToX(nowH);

  const hours: (0 | 6 | 12 | 18)[] = [0, 6, 12, 18];
  const sixTicks: { h: 0 | 6 | 12 | 18; x: number; text: string }[] = [];

  const exactOnSix =
    now.getMinutes() === 0 && now.getSeconds() < 1 && [0, 6, 12, 18].includes(now.getHours());

  for (const h of hours) {
    if (exactOnSix && h === now.getHours()) {
      continue;
    }
    const x = hourToX(h);
    if (isAdjacentToLastSixBlock(h, nowH)) {
      sixTicks.push({ h, x, text: String(h).padStart(2, "0") });
      continue;
    }
    if (Math.abs(x - nowX) < MIN_SIX_PX) {
      continue;
    }
    sixTicks.push({ h, x, text: String(h).padStart(2, "0") });
  }

  return { sixTicks };
}
