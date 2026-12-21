// One place to tune the site's script-driven motion (built on Motion, motion.dev).
// CSS transitions and the page-load blur live in the components' and global.css styles instead.
//
// Springs: stiffness pulls toward the target, damping resists speed, mass makes it heavier.
// Lower damping relative to stiffness means more overshoot. A new target mid-flight keeps the current speed.

/** Hover card over GradeSpec and Reddit Thread Navigator. Damping 22 lets it overshoot a touch. */
export const previewSpring = { type: "spring", stiffness: 170, damping: 22, mass: 1, restDelta: 0.2, restSpeed: 2 } as const;
/** The fan of covers over Case Competitions is wider, so it settles without any swing. */
export const fanSpring = { ...previewSpring, damping: 30 } as const;

/** How far the hover card leans into sideways movement: degrees per px/s of speed, and the most it leans. */
export const previewLean = { perSpeed: 0.006, max: 4 } as const;
export const fanLean = { perSpeed: 0.0015, max: 1 } as const;
/** The lean eases toward its target on this spring rather than jumping with every change in speed. Critically damped, so it never swings past. */
export const leanSpring = { stiffness: 260, damping: 32, mass: 1, restDelta: 0.01 } as const;

/** Switching the hover card between GradeSpec and Reddit Thread Navigator: the reel slides (CSS, 280ms) and blurs only
    for the fast first part of the slide, so it's sharp well before it lands. */
export const reelSwitch = { ms: 150, blur: 4 } as const;

/** Sticker wall: double-click a sticker and it springs up to a big view (a little bounce), then tucks back quickly. */
export const stickerZoomIn = { type: "spring", duration: 0.5, bounce: 0.22 } as const;
export const stickerZoomOut = { type: "spring", duration: 0.35, bounce: 0 } as const;

/** Cursor tag on links: a quick follow with no overshoot (damping at 2 × √stiffness). Gets 90% of the way in ~110ms. */
export const tagSpring = { type: "spring", stiffness: 1300, damping: 72, mass: 1, restDelta: 0.2, restSpeed: 2 } as const;

/** Slide viewer: zooming up out of a cover, and shrinking back into it. Durations in seconds. */
export const viewerOpen = { duration: 0.45, ease: [0.23, 1, 0.32, 1], fadeIn: 0.08 } as const;
export const viewerClose = { duration: 0.34, ease: [0.23, 1, 0.32, 1] } as const;
/** The slide and the cover photo blend into each other while the viewer zooms. Blur peaks halfway through the blend.
    The shares are how much of the zoom the blend takes: done early on open, done just before landing on close. */
export const viewerMorph = { blur: 6, openShare: 0.45, closeShare: 0.8 } as const;
export const scrimIn = { duration: 0.36, ease: "easeOut" } as const;
export const scrimOut = { duration: 0.2, ease: [0.23, 1, 0.32, 1] } as const;
/** With reduced motion the viewer skips the zoom and only fades in and out. */
export const viewerFade = { duration: 0.15, ease: "easeOut" } as const;
