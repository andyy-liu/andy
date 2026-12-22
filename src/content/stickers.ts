import type { ImageMetadata } from "astro";
import { stickerArt } from "./sticker-art";
import owala from "../assets/stickers/owala.png";
import macbook from "../assets/stickers/macbook-pro-hd.png";
import keyboard from "../assets/stickers/zoom65-hd.png";

export type Sticker = {
  id: string;
  caption: string;
  /** Cut-out photo on a transparent background (src/assets/stickers). Until then `art` is drawn. */
  image?: ImageMetadata;
  art?: string;
  /** Position on the wall, as a % of the wall's width/height, plus rotation in degrees. */
  x: number;
  y: number;
  width: number;
  rotate: number;
  /** Drafts show only on the local dev server, not on the live site. */
  draft?: boolean;
};

export const stickers: Sticker[] = [
  { id: "macbook", caption: "M5 MacBook Pro", image: macbook, x: 1.5, y: 8, width: 29, rotate: -4 },
  { id: "bottle", caption: "Owala Sway, 30 oz", image: owala, x: 36.5, y: 2, width: 12.5, rotate: 7 },
  { id: "keyboard", caption: "Zoom65 V2, Botanical keycaps", image: keyboard, x: 55, y: 6, width: 36, rotate: 4 },
  { id: "eightball", caption: "billiards", art: stickerArt.eightball, x: 23, y: 58, width: 15, rotate: 0, draft: true },
  { id: "notebook", caption: "notebook", art: stickerArt.notebook, x: 4, y: 54, width: 14.5, rotate: -6, draft: true },
  { id: "headphones", caption: "headphones", art: stickerArt.headphones, x: 49, y: 39, width: 25, rotate: -6, draft: true },
  { id: "frisbee", caption: "ultimate disc", art: stickerArt.frisbee, x: 77, y: 51, width: 19.6, rotate: 0, draft: true },
];
