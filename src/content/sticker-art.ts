// Placeholder sticker drawings (same as the Figma file). Each one is a white "die-cut" outline
// plus flat art. Swap for real cut-out photos by setting `image` on the sticker in site.ts.

const sticker = (w: number, h: number, silhouette: string, art: string) =>
  `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
  `<g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round">${silhouette}</g>${art}</svg>`;

export const stickerArt = {
  notebook: sticker(104, 138,
    '<rect x="10" y="10" width="84" height="118" rx="7"/>',
    '<rect x="10" y="10" width="84" height="118" rx="7" fill="#26272A"/><path d="M17 10h5v118h-5a7 7 0 0 1-7-7V17a7 7 0 0 1 7-7z" fill="#1B1C1E"/><rect x="80" y="10" width="4" height="118" fill="#151617"/><text x="62" y="116" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="1.5" fill="#C9B27C">AL</text>'),
  headphones: sticker(140, 130,
    '<path d="M28 80V64a42 42 0 0 1 84 0v16" fill="none" stroke-width="26"/><rect x="14" y="66" width="30" height="50" rx="14"/><rect x="96" y="66" width="30" height="50" rx="14"/>',
    '<path d="M28 80V64a42 42 0 0 1 84 0v16" stroke="#E6E0D6" stroke-width="12" stroke-linecap="round"/><rect x="14" y="66" width="30" height="50" rx="14" fill="#E6E0D6"/><rect x="96" y="66" width="30" height="50" rx="14" fill="#E6E0D6"/><rect x="34" y="72" width="10" height="38" rx="5" fill="#C9C0B2"/><rect x="96" y="72" width="10" height="38" rx="5" fill="#C9C0B2"/>'),
  frisbee: sticker(110, 110,
    '<circle cx="55" cy="55" r="46"/>',
    '<circle cx="55" cy="55" r="46" fill="#F3C44C"/><circle cx="55" cy="55" r="34" stroke="#E0A92C" stroke-width="3"/><circle cx="55" cy="55" r="20" fill="#F7D46F"/>'),
  eightball: sticker(90, 90,
    '<circle cx="45" cy="45" r="36"/>',
    '<circle cx="45" cy="45" r="36" fill="#1E1F22"/><circle cx="51" cy="38" r="14" fill="#FFFFFF"/><circle cx="51" cy="33.5" r="3.6" stroke="#1E1F22" stroke-width="2.2"/><circle cx="51" cy="42" r="4.6" stroke="#1E1F22" stroke-width="2.2"/><ellipse cx="32" cy="28" rx="7" ry="4" fill="#FFFFFF" fill-opacity="0.18" transform="rotate(-30 32 28)"/>'),
};
