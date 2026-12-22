# andyliu.ca

Personal site. Astro, static output, plain CSS. Design lives in the Figma file "Andy Liu — Personal Site".

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

Cloudflare Workers Builds runs `npm run build` and then `npx wrangler deploy` on pushes to `main`. The `personal-website` Worker serves the static files in `dist` as configured in `wrangler.jsonc`. To check the deployment locally, run `npm run build` followed by `npx wrangler deploy --dry-run`.

## Editing

- **All copy and links:** `src/content/site.ts`. Layout code never needs to change for content edits.
- **Intro links:** wrap a phrase in `{braces}` in `intro` and add it to `introLinks`. `#id` jumps to that row; a URL opens in a new tab.
- **Schools:** the Western and Ivey marks beside the name are `degree`. Each links to its own school, and they share one tag centred over both.
- **Experience:** `about` is the line everyone sees, `did` is the paragraph that opens on click. The logo (`src/assets/logos/`) links to the site.
- **Drafts:** a `work` item with `draft: true` appears faded in `npm run dev` and is left out of the build. The entire “Things I keep with me” section is dev-only, including all stickers.
- **Photos:** put files in `src/assets/photos/`, import them in `site.ts`, and add them to `photos`. The first one starts on top. All show at 3:4, so other shapes are cropped from the centre, and Astro resizes them.
- **Hover screenshots:** same, in `src/assets/previews/`, set `preview` on the work item.
- **Motion:** the hover card, the fan of covers, the cursor tag and the slide viewer's zoom run on [Motion](https://motion.dev). Their springs, lean and timings are all in `src/lib/motion.ts`. CSS transitions and the page-load blur (`.column` in `global.css`) stay in CSS.
- **Case competitions:** `npm run deck -- ~/Downloads/deck.pdf banxx` turns a deck PDF into sharp slide images at two widths and a cover (needs `brew install poppler`). The cover comes from slide 1, or pass a page number after the name. To use your own cover, put a 16:9 image at `src/assets/covers/<name>.png` first; the script leaves it alone unless you pass a page number. Then add `deck` to that competition in `site.ts` with the `pages` it prints. Competitions without a deck show as a plain row. Give a competition a `fullName` to show a longer name in the slide viewer than fits on its card. They all live inside the Case Competitions row in Selected work, which opens in place.
- **Stickers:** `npm run sticker -- ~/Desktop/photo.jpg keyboard` cuts the object out of any photo, adds the white edge and saves `src/assets/stickers/keyboard.png` (macOS 14+). Import it in `src/content/stickers.ts` and set `image` on the sticker. Position is `x`/`y`/`width` as % of the wall. The wall shrinks to fit the stickers that are showing.
- **Colors/type:** `src/styles/global.css` (mirrors the Figma variables and text styles).

## Pieces

| File | What it does |
| --- | --- |
| `src/components/SocialLinks.astro` | Email, LinkedIn and GitHub icons (`src/assets/icons/`) beside the name |
| `src/components/IntroLink.astro` | Underlined phrase in the intro that jumps to a row or links out |
| `src/components/CursorTag.astro` | The small dark tag on the cursor. Any element opts in with `data-tag` |
| `src/components/LocalTime.astro` | The time in London, Ontario, in the footer |
| `src/components/PhotoStack.astro` | Pile of 3:4 photos. Drag/swipe/click/arrow keys to flip |
| `src/components/ExperienceList.astro` | Jobs that open to show the work; the start date slides out on hover; logos link out |
| `src/components/WorkList.astro` | Linked projects with a framed screenshot card that follows the cursor above the row |
| `src/components/Competitions.astro` | Cover cards for decks, a viewer to flip through slides, and a list of the rest |
| `src/components/StickerWall.astro` | Drag stickers on desktop; tap to wiggle on touch; double-click or double-tap for a bigger view |
