// Everything the homepage says lives in this file. Edit text here, not in the components.
import type { ImageMetadata } from "astro";
import { stickerArt } from "./sticker-art";
import openaiLogo from "../assets/logos/openai.png";
import boostedLogo from "../assets/logos/boosted.png";
import boostedWhite from "../assets/logos/boosted-white.svg";
import gradespecWhite from "../assets/logos/gradespec.svg";
import iveyLogo from "../assets/logos/ivey.svg";
import westernCrest from "../assets/logos/western.svg";
import autumnLogo from "../assets/logos/autumn.png";
import kbhLogo from "../assets/logos/kbh.png";
import turingLogo from "../assets/logos/turing.png";
import gradespecShot from "../assets/previews/gradespec.png";
import flowers from "../assets/photos/flowers.jpg";
import headshot from "../assets/photos/headshot.jpg";
import shanghai from "../assets/photos/shanghai.jpg";
import agenticCommerceCover from "../assets/covers/agentic-commerce.png";
import banxxCover from "../assets/covers/banxx.png";
import foundersCover from "../assets/covers/founders-payment-network.png";
import owala from "../assets/stickers/owala.png";
import macbook from "../assets/stickers/macbook-pro-hd.png";
import keyboard from "../assets/stickers/zoom65-hd.png";
import redditShot from "../assets/previews/reddit-thread-navigator.png";

export type Photo = {
  /** Import a file from src/assets/photos. Shown at 3:4, cropped from the centre if it's another shape. */
  image: ImageMetadata;
  /** Not shown. Screen readers read it out. */
  alt: string;
};

export type Job = {
  id: string;
  company: string;
  role: string;
  href: string;
  logo: ImageMetadata;
  /** Rests as the end year (or "Present" if `end` is left out); the rest slides out on hover. */
  start: { month: string; year: number };
  end?: { month: string; year: number };
  /** One line on the company, always visible. */
  about: string;
  /** What you did there and what it changed, in two or three sentences. Shown when the row is opened. */
  did: string;
  /** An optional link after `did`, like an events calendar. Left out until `href` is filled in. */
  cta?: { text: string; href: string };
};

export type Work = {
  id?: string;
  title: string;
  description: string;
  year: string;
  href?: string;
  /** Screenshot for the floating hover card. Until then the card shows `tint`. */
  preview?: ImageMetadata;
  tint?: [string, string];
  /** Drafts show faded in `npm run dev` and are left out of the real build. */
  draft?: boolean;
  /** Opens in place to show what's passed into WorkList (used for Case Competitions). */
  opens?: boolean;
};

/** A case competition. With a `deck` it gets a cover card that opens the slides; without one it's a row in the list. */
export type Competition = {
  /** Shown on the cover card, so it has to fit on one line there. */
  name: string;
  /** Longer name for the slide viewer's header, where there's room. Falls back to `name`. */
  fullName?: string;
  /** Who ran or sponsored it, as you'd write it on LinkedIn. */
  sponsors: string;
  result: string;
  year: string;
  /** Made by `npm run deck -- deck.pdf <slug>`, which prints `pages`. */
  deck?: { slug: string; pages: number; cover: ImageMetadata };
};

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

/** `href` is a URL, or `#id` of a job or work item. `logo` is a light one, shown on the dark tag. */
export type IntroLink = { href: string; tag: string; logo?: ImageMetadata };

export type SocialLink = { label: string; icon: "email" | "linkedin" | "github"; href: string };

export const site = {
  name: "Andy Liu",
  url: "https://andyliu.ca",
  description:
    "I enjoy creating experiences for people, both in software and in real life.",

  /** The Western and Ivey marks beside the name, each linking to its school. Both show the same tag, for the one dual degree.
      Sized so the crest and the "I" are both as tall as the capitals in the name. */
  degree: [
    { tag: "CS and business", label: "Western University", href: "https://www.uwo.ca/", logo: westernCrest, width: 11.5, height: 14 },
    { tag: "CS and business", label: "Ivey Business School", href: "https://www.ivey.uwo.ca/", logo: iveyLogo, width: 38, height: 24 },
  ],

  /** Wrap a phrase in {braces} to link it using `introLinks`. */
  intro: [
    "I deeply enjoy creating experiences for people, both in software and in real life. My recent work includes consumer products in {edtech} and {fintech}, and events with OpenAI and the {Ivey Product Society}.",
    "I started out in product management, and have since been drawn to product engineering because I care about the details of what I make. In the future, I hope to work on consumer products that improve people's lives and are a joy to use.",
    "On the side, I'm a big fan of puzzle games, consumer hardware, ultimate frisbee, and a good slop bowl.",
  ],

  introLinks: {
    edtech: { href: "#gradespec", tag: "GradeSpec", logo: gradespecWhite },
    fintech: { href: "#boosted", tag: "Boosted.ai", logo: boostedWhite },
    "Ivey Product Society": { href: "https://www.instagram.com/iveyproductsociety_/", tag: "Instagram" },
  } as Record<string, IntroLink>,

  photos: [
    { image: headshot, alt: "Andy smiling in a navy Ivey Product Society quarter-zip" },
    { image: shanghai, alt: "Shanghai skyline lit up at night, seen from across the river" },
    { image: flowers, alt: "Hand holding a bouquet of white roses and baby's breath" },
  ] satisfies Photo[],

  experience: [
    {
      id: "openai",
      company: "OpenAI",
      role: "Campus Lead",
      href: "https://openai.com/student-collective/",
      logo: openaiLogo,
      start: { month: "Aug", year: 2026 },
      about: "One of 140 inaugural campus leads in OpenAI's global university ambassador program.",
      did: "I run hands-on ChatGPT workshops at Western, partnering with clubs across campus to show students in every discipline new ways it can help them.",
      cta: { text: "Come out to an event!", href: "https://luma.com/openai-collective-western" },
    },
    {
      id: "boosted",
      company: "Boosted.ai",
      role: "Product Intern",
      href: "https://www.boosted.ai/",
      logo: boostedLogo,
      start: { month: "May", year: 2026 },
      end: { month: "Aug", year: 2026 },
      about: "Series B startup building agentic AI for investors, with clients like BMO, CIBC and Questrade.",
      did: "I improved the UX of our app for portfolio managers and buy-side analysts, and worked on growth and notification strategy for our retail app. Between customer conversations and jams with design and engineering, I also built internal tools for both teams.",
    },
    {
      id: "turing",
      company: "Turing",
      role: "AI Evaluation",
      href: "https://www.turing.com/",
      logo: turingLogo,
      start: { month: "Jun", year: 2025 },
      end: { month: "Aug", year: 2025 },
      about: "AI company that helps frontier labs train and evaluate their models.",
      did: "I evaluated AI answers to student questions, which became training data for models like ChatGPT and Gemini. I also built tests and tools that caught drops in response quality.",
    },
    {
      id: "autumn",
      company: "Autumn",
      role: "Product Intern",
      href: "https://www.autumn.co/",
      logo: autumnLogo,
      start: { month: "May", year: 2025 },
      end: { month: "Aug", year: 2025 },
      about: "Seed startup connecting bereaved families with funeral providers and resources.",
      did: "I focused on product growth through social media. I also helped build a funeral price calculator, since funeral homes make their prices notoriously hard to find online.",
    },
    {
      id: "kbh",
      company: "Kids Brain Health+",
      role: "Business Development Intern",
      href: "https://kidsbrainhealth.ca/",
      logo: kbhLogo,
      start: { month: "Jun", year: 2025 },
      end: { month: "Aug", year: 2025 },
      about: "National non-profit funding support services for children with neurodevelopmental disabilities.",
      did: "I helped portfolio companies with their go-to-market plans and did research to inform our $6.7M innovation fund. I also helped plan a conference in Calgary!",
    },
  ] satisfies Job[],

  work: [
    {
      id: "gradespec",
      title: "GradeSpec",
      description:
        "Automatic grade dashboard for university students. 1,000+ users, 12,000+ courses.",
      year: "Present",
      href: "https://www.gradespec.ca/",
      preview: gradespecShot,
    },
    {
      title: "Reddit Thread Navigator",
      description:
        "A product feature proposal for finding your way through long comment threads.",
      year: "2026",
      href: "https://www.figma.com/deck/yYGhwmDKhUW69zsDLF7wGc/Reddit-Thread-Navigator---Slides",
      preview: redditShot,
    },
    {
      id: "competitions",
      title: "Case Competitions",
      description: "Although I don't do them anymore, they taught me how to tell a story and communicate clearly.",
      year: "2024 – 2026",
      opens: true,
    },
  ] satisfies Work[],

  competitions: [
    {
      name: "Tech Consulting Conference",
      fullName: "Technology Consulting Conference",
      sponsors: "BCG x EY x Scotiabank",
      result: "1st place",
      year: "2025",
      deck: { slug: "banxx", pages: 39, cover: banxxCover },
    },
    {
      name: "Pitch the Future",
      sponsors: "KPMG",
      result: "3rd place",
      year: "2024",
      deck: { slug: "founders-payment-network", pages: 40, cover: foundersCover },
    },
    {
      name: "U-Innovate Challenge",
      sponsors: "TECHNATION x Interac",
      result: "Finalist",
      year: "2026",
      deck: { slug: "agentic-commerce", pages: 19, cover: agenticCommerceCover },
    },
    { name: "Toronto McKinsey Challenge", sponsors: "McKinsey", result: "1st place", year: "2026" },
    { name: "Aspire Case Competition", sponsors: "Accenture", result: "1st place", year: "2024" },
    { name: "Product Design Sprint", sponsors: "Telus", result: "Finalist", year: "2025" },
  ] satisfies Competition[],

  stickers: [
    { id: "macbook", caption: "M5 MacBook Pro", image: macbook, x: 1.5, y: 8, width: 29, rotate: -4 },
    { id: "bottle", caption: "Owala Sway, 30 oz", image: owala, x: 36.5, y: 2, width: 12.5, rotate: 7 },
    { id: "keyboard", caption: "Zoom65 V2, Botanical keycaps", image: keyboard, x: 55, y: 6, width: 36, rotate: 4 },
    { id: "eightball", caption: "billiards", art: stickerArt.eightball, x: 23, y: 58, width: 15, rotate: 0, draft: true },
    { id: "notebook", caption: "notebook", art: stickerArt.notebook, x: 4, y: 54, width: 14.5, rotate: -6, draft: true },
    { id: "headphones", caption: "headphones", art: stickerArt.headphones, x: 49, y: 39, width: 25, rotate: -6, draft: true },
    { id: "frisbee", caption: "ultimate disc", art: stickerArt.frisbee, x: 77, y: 51, width: 19.6, rotate: 0, draft: true },
  ] satisfies Sticker[],

  location: "London, Ontario",
  timeZone: "America/Toronto",
  links: [
    { label: "Email", icon: "email", href: "mailto:andyliulinkedin@gmail.com" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/aliu24/" },
    { label: "GitHub", icon: "github", href: "https://github.com/andyy-liu" },
  ] satisfies SocialLink[],
};
