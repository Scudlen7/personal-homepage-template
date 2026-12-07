/**
 * Shared site details and the original English content.
 *
 * NOTE: the copy below is neutral sample copy (placeholder). Replace the
 * name, bio, projects, posts and links with your own text — nothing else
 * needs to change.
 */

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  tags: string[];
  /** Two stops of a soft gradient standing in for a cover image (no photos used). */
  cover: { from: string; to: string; angle: number };
  image?: { src: string; alt: string | Record<"zh-CN" | "zh-TW" | "en", string> };
  featured: boolean;
  meta: { label: string; value: string }[];
  body: { heading?: string; paragraphs: string[] }[];
  link?: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** ISO date for machine-readable markup */
  isoDate: string;
  readingTime: string;
  tags: string[];
  /** Short blocks rendered as an article; "text" is a paragraph, "code" a code block. */
  blocks: PostBlock[];
};

export type PostBlock =
  | { type: "h2"; text: string; id?: string }
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang: string; lines: CodeLine[] };

export type CodeToken = {
  text: string;
  kind?: "keyword" | "string" | "comment" | "number" | "fn";
};

export type CodeLine = CodeToken[];

const email = "hello@example.com";

export const site = {
  name: "Li Ming",
  nameZh: "李明",
  role: "Product Engineer & Interface Designer",
  headline: ["Quiet interfaces,", "carefully made."],
  intro:
    "I design and build software for the web — mostly tools, editorial products and the small details that make them feel considered.",
  collaboration:
    "I take on one or two projects at a time, usually product sites, editorial tools and design systems.",
  location: "Shanghai, China",
  available: "Open to new collaborations",
  email,
  url: "https://example.com",
  description:
    "Projects and writing by a product engineer and interface designer building tools and editorial software for the web.",
  socials: [
    { label: "Email", value: email, href: `mailto:${email}`, icon: "Mail" },
    { label: "GitHub", value: "github.com", href: "https://github.com/", icon: "Link2", placeholder: true },
    { label: "X", value: "x.com", href: "https://x.com/", icon: "AtSign", placeholder: true },
    { label: "LinkedIn", value: "linkedin.com", href: "https://www.linkedin.com/", icon: "Globe", placeholder: true },
  ],
  heroStats: [
    { label: "Years building", value: "9" },
    { label: "Shipped products", value: "24" },
    { label: "Based in", value: "Shanghai" },
  ],
  work: {
    title: "Things I have built",
    intro: "A selection of product work, editorial sites and small open-source tools. Open any card for the story behind it.",
    description: "Selected product, editorial and tooling work — each with a short write-up.",
    featuredTitle: "Selected work",
  },
  writing: {
    title: "Notes on craft",
    intro: "Short essays about building interfaces: motion rules that hold up, budgets measured from the reader's side, and the parts of design that are really about restraint.",
    description: "Notes on interface craft, motion, performance and typography.",
  },
  about: {
    title: "A designer who ships, an engineer who sketches.",
    lead:
      "I work at the seam between design and engineering: shaping a product's structure, then writing the interface that carries it. Nine years, mostly small teams, mostly tools people use every day.",
    contactNote: "The quickest way to reach me is email. I reply within a day or two.",
    paragraphs: [
      "I started as a front-end engineer, spent a few years as the only designer at a document startup, and have been doing both ever since. That mix means I can take an idea from a rough whiteboard sketch to a shipped release without handing it across a wall.",
      "Most of my work is quiet: reading tools, editors, catalogues, dashboards. I care about type, rhythm and restraint, and I believe most products get better when a feature is removed rather than added.",
      "Outside of work I photograph streets at dawn, collect old type specimens, and maintain a small open-source library for typographic layouts.",
    ],
    skills: [
      { group: "Design", items: ["Interface design", "Design systems", "Typography", "Prototyping"] },
      { group: "Engineering", items: ["TypeScript", "React / Next.js", "UI animation", "Accessibility"] },
      { group: "Craft", items: ["Performance budgets", "Web standards", "Content modelling", "Writing"] },
    ],
    timeline: [
      { year: "2022 — now", title: "Independent product engineer", place: "Self-employed" },
      { year: "2019 — 2022", title: "Design engineer", place: "A document software studio" },
      { year: "2016 — 2019", title: "Front-end engineer", place: "A reading-products startup" },
    ],
  },
  footerNote: "Built with Next.js, Tailwind CSS and a lot of whitespace.",
};

export const isDemoSite = new URL(site.url).hostname === "example.com" || site.email.endsWith("@example.com");

export const projects: Project[] = [
  {
    slug: "ledger",
    title: "Ledger",
    summary:
      "A calm reading environment for long documents — paginated, annotated, and fast on a train.",
    year: "2026",
    role: "Design & build",
    tags: ["Product", "Editorial"],
    cover: { from: "#2D5A4B", to: "#7FA593", angle: 135 },
    image: {
      src: "/projects/ledger.webp",
      alt: {
        "zh-CN": "Ledger 概念设计，展示阅读页面、选中文段和页边批注",
        "zh-TW": "Ledger 概念設計，展示閱讀頁面、選取段落與頁邊批註",
        en: "Ledger concept showing a reading page, highlighted text and margin annotations",
      },
    },
    featured: true,
    meta: [
      { label: "Client", value: "Independent" },
      { label: "Timeline", value: "14 weeks" },
      { label: "Stack", value: "Next.js, TypeScript" },
    ],
    body: [
      {
        paragraphs: [
          "Ledger began as a complaint. Long research documents were being read in the same place emails were being answered, and neither activity got the attention it deserved.",
          "The product gives a document a single quiet column, real pagination, a margin for notes, and nothing else. Everything that did not help reading was left out of the first release.",
        ],
      },
      {
        heading: "The interface",
        paragraphs: [
          "A 68-character measure, an optical margin for annotations, and a page-turn that respects your scroll position.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Restraint is a feature you have to maintain. Every week someone asked for a highlight colour, a toolbar, a comment stream — and every week the answer was to make the existing thing better instead.",
        ],
      },
    ],
  },
  {
    slug: "atlas",
    title: "Atlas",
    summary:
      "A catalogue of type specimens and paper samples, organised the way designers actually look for them.",
    year: "2026",
    role: "Design & build",
    tags: ["Catalogue", "Motion"],
    cover: { from: "#1F4A57", to: "#8FB4BC", angle: 155 },
    image: {
      src: "/projects/atlas.webp",
      alt: {
        "zh-CN": "Atlas 概念设计，展示字体样张、纸张色卡和分类栏",
        "zh-TW": "Atlas 概念設計，展示字體樣張、紙張色卡與分類欄",
        en: "Atlas concept showing type specimens, paper swatches and a category sidebar",
      },
    },
    featured: true,
    meta: [
      { label: "Client", value: "Small press" },
      { label: "Timeline", value: "9 weeks" },
      { label: "Stack", value: "Next.js, Tailwind" },
    ],
    body: [
      {
        paragraphs: [
          "Atlas is a reference library for people who choose paper the way others choose wine. It needed to hold thousands of entries and still feel like a printed book.",
          "Entrances are staggered by a twelfth of a second, scrolling reveals happen once, and hover is the only place a shadow is allowed.",
        ],
      },
      {
        heading: "Structure",
        paragraphs: [
          "Every specimen is a page with its own shareable address, generated at build time. The detail view expands from the card you clicked, so you never lose your place in the catalogue.",
        ],
      },
    ],
  },
  {
    slug: "quiet-meter",
    title: "Quiet Meter",
    summary:
      "An open-source performance budget for editorial sites, measured from the reader's side.",
    year: "2026",
    role: "Build",
    tags: ["Open source", "Tooling"],
    cover: { from: "#4A3F2D", to: "#B9A98A", angle: 120 },
    image: {
      src: "/projects/quiet-meter.webp",
      alt: {
        "zh-CN": "Quiet Meter 概念设计，展示页面体积、加载时间和性能预算趋势图",
        "zh-TW": "Quiet Meter 概念設計，展示頁面大小、載入時間與效能預算趨勢圖",
        en: "Quiet Meter concept showing page weight, load time and a performance-budget chart",
      },
    },
    featured: true,
    meta: [
      { label: "Client", value: "Open source" },
      { label: "Timeline", value: "Ongoing" },
      { label: "Stack", value: "TypeScript, Playwright" },
    ],
    body: [
      {
        paragraphs: [
          "Most performance budgets are written for the fastest connection in the office. Quiet Meter measures the same pages on a slow phone, on a train, with the CPU throttled.",
        ],
      },
      {
        heading: "Why it exists",
        paragraphs: [
          "Editorial sites are read in the worst conditions we ignore in review. The tool reports three numbers only — first screen bytes, main-thread time, and layout shifts — because three numbers get fixed and thirty get ignored.",
        ],
      },
    ],
  },
  {
    slug: "slow-hours",
    title: "Slow Hours",
    summary:
      "A small journal for teams that ship weekly, with a layout that reads like a magazine and costs like a text file.",
    year: "2026",
    role: "Design & build",
    tags: ["Editorial", "Product"],
    cover: { from: "#3A3550", to: "#A9A2C2", angle: 145 },
    image: {
      src: "/projects/slow-hours.webp",
      alt: {
        "zh-CN": "Slow Hours 概念设计，展示团队周刊的杂志版式和阅读桌照片",
        "zh-TW": "Slow Hours 概念設計，展示團隊週刊的雜誌版式與閱讀桌照片",
        en: "Slow Hours concept showing a magazine-style weekly issue with a reading-desk photograph",
      },
    },
    featured: false,
    meta: [
      { label: "Client", value: "A product team" },
      { label: "Timeline", value: "6 weeks" },
      { label: "Stack", value: "Next.js, MDX" },
    ],
    body: [
      {
        paragraphs: [
          "Slow Hours is a weekly note published inside a company. It needed to be as easy to read as a magazine and as easy to write as a text file.",
        ],
      },
    ],
  },
  {
    slug: "margin",
    title: "Margin",
    summary:
      "A typographic layout library that keeps vertical rhythm intact across breakpoints.",
    year: "2026",
    role: "Build",
    tags: ["Open source", "Typography"],
    cover: { from: "#2D5A4B", to: "#C7D8CF", angle: 100 },
    image: {
      src: "/projects/margin.webp",
      alt: {
        "zh-CN": "Margin 概念设计，对照桌面和手机排版在同一基线网格上的对齐效果",
        "zh-TW": "Margin 概念設計，對照桌面與手機排版在同一基線網格上的對齊效果",
        en: "Margin concept comparing desktop and mobile typography aligned to a baseline grid",
      },
    },
    featured: false,
    meta: [
      { label: "Client", value: "Open source" },
      { label: "Timeline", value: "Ongoing" },
      { label: "Stack", value: "TypeScript, CSS" },
    ],
    body: [
      {
        paragraphs: [
          "Typography on the web usually falls apart at the second breakpoint. Margin keeps a single rhythm scale and snaps every element back to it.",
        ],
      },
    ],
  },
  {
    slug: "field-notes",
    title: "Field Notes",
    summary:
      "A photo-led field journal for a design studio, built around slow images and short captions.",
    year: "2026",
    role: "Design & build",
    tags: ["Editorial", "Motion"],
    cover: { from: "#5A3A2D", to: "#C9A794", angle: 130 },
    image: {
      src: "/projects/field-notes.webp",
      alt: {
        "zh-CN": "Field Notes 概念设计，以海岸建筑照片和简短图注组成图片日志",
        "zh-TW": "Field Notes 概念設計，以海岸建築照片與簡短圖說組成攝影日誌",
        en: "Field Notes concept showing a photo journal of coastal architecture with a short caption",
      },
    },
    featured: false,
    meta: [
      { label: "Client", value: "Design studio" },
      { label: "Timeline", value: "5 weeks" },
      { label: "Stack", value: "Next.js, GSAP" },
    ],
    body: [
      {
        paragraphs: [
          "Field Notes exists to publish one entry a week, with images that load slowly on purpose and reveal once as you reach them.",
        ],
      },
    ],
  },
];

export const posts: Post[] = [
  {
    slug: "one-motion-system-per-element",
    title: "One motion system per element",
    excerpt:
      "The simplest rule that keeps animation from becoming noise: a single element answers to a single library.",
    date: "Nov 18, 2026",
    isoDate: "2026-11-18",
    readingTime: "6 min read",
    tags: ["Motion", "Craft"],
    blocks: [
      {
        type: "p",
        text: "Every animation bug I have fixed this year came from two systems writing to the same element. A transition on the card, a spring on the same card's transform, and a scroll timeline that also nudged it. Each one looked harmless in review.",
      },
      {
        type: "p",
        text: "The rule I now follow is boring and it works: if Motion owns an element, GSAP never touches it. If a CSS transition owns the hover, no script rewrites that property.",
      },
      { type: "h2", text: "Why it happens" },
      {
        type: "p",
        text: "Libraries are easy to add and invisible once added. Hover states arrive first as CSS, then a designer asks for a spring, and suddenly the transform belongs to two owners who never met.",
      },
      {
        type: "code",
        lang: "css",
        lines: [
          [{ text: "/* One owner: the transition below is the whole hover story */" , kind: "comment" }],
          [{ text: ".card {", kind: "keyword" }],
          [{ text: "  transition: transform " }, { text: "240ms", kind: "number" }, { text: " ease-out;" }],
          [{ text: "}" }],
          [{ text: ".card:hover {", kind: "keyword" }],
          [{ text: "  transform: translateY(" }, { text: "-4px", kind: "number" }, { text: ");" }],
          [{ text: "}" }],
        ],
      },
      { type: "h2", text: "A working division" },
      {
        type: "list",
        items: [
          "CSS transitions own hover, focus and colour changes.",
          "Motion owns menu springs, layout indicators and staggered entrances.",
          "GSAP owns scroll reveals on the home page only, and sets each element once.",
        ],
      },
      {
        type: "quote",
        text: "If two systems can write the same property, one of them is a future bug.",
      },
      { type: "h2", text: "Reveal once, then stop" },
      {
        type: "p",
        text: "Scroll reveals that reset on the way back up turn a page into a light show. ScrollTrigger gets a once flag, and the element is marked with a data attribute so a remount cannot animate it twice.",
      },
    ],
  },
  {
    slug: "a-performance-budget-for-readers",
    title: "A performance budget measured from the reader's side",
    excerpt:
      "Your first screen is not measured in the office. It is measured on a slow phone on a train.",
    date: "Oct 02, 2026",
    isoDate: "2026-10-02",
    readingTime: "8 min read",
    tags: ["Performance", "Web"],
    blocks: [
      {
        type: "p",
        text: "I keep meeting teams who can quote their Lighthouse score and cannot tell me how big their first screen is on a throttled connection. The score measures a synthetic phone with a warm cache.",
      },
      { type: "h2", text: "Three numbers" },
      {
        type: "list",
        items: [
          "Bytes needed for the first screen to be readable.",
          "Main-thread time before the page answers a tap.",
          "Layout shift in the first two seconds.",
        ],
      },
      {
        type: "p",
        text: "A first screen under one hundred kilobytes does more for how a site feels than any number of optimisations spread across a codebase.",
      },
      {
        type: "code",
        lang: "ts",
        lines: [
          [{ text: "const budget = {", kind: "keyword" }],
          [{ text: "  firstScreenBytes: " }, { text: "100_000", kind: "number" }, { text: "," }],
          [{ text: "  mainThreadMs: " }, { text: "250", kind: "number" }, { text: "," }],
          [{ text: "  layoutShift: " }, { text: "0.02", kind: "number" }, { text: "," }],
          [{ text: "};" }],
        ],
      },
      { type: "h2", text: "Fonts are the habit" },
      {
        type: "p",
        text: "Two families, two weights, subset to the scripts you actually use. `next/font` handles the request and the fallback metrics, which removes most of the flash you would otherwise fix by hand.",
      },
      {
        type: "quote",
        text: "A budget you never check is a wish. A budget that fails the build is a standard.",
      },
    ],
  },
  {
    slug: "whitespace-is-a-feature",
    title: "Whitespace is a feature",
    excerpt:
      "Removing a border is not styling. It is a statement about where attention should go.",
    date: "Sep 09, 2026",
    isoDate: "2026-09-09",
    readingTime: "5 min read",
    tags: ["Design", "Craft"],
    blocks: [
      {
        type: "p",
        text: "The fastest way to make an interface look calmer is to delete things: the card borders, the resting shadows, the second accent colour, half of the icons.",
      },
      { type: "h2", text: "What is left has to work harder" },
      {
        type: "p",
        text: "Once the border is gone, spacing carries the hierarchy. A rhythm of 8, 16, 32 and 64 pixels is not a constraint, it is the whole design.",
      },
      {
        type: "list",
        items: [
          "One accent colour, used for links and one call to action.",
          "Shadows only on hover, so the page has a resting state.",
          "Type sizes set from a scale, not from the size that happened to fit.",
        ],
      },
      { type: "h2", text: "The test" },
      {
        type: "p",
        text: "Squint at the page. If you can still tell what matters first, the hierarchy is real. If it turns into a grey rectangle with boxes, no amount of subtle motion will save it.",
      },
    ],
  },
  {
    slug: "shipping-a-detail-view",
    title: "Shipping a detail view that keeps your place",
    excerpt:
      "A card that opens into a page should feel like the same object growing, not a new page arriving.",
    date: "Aug 21, 2026",
    isoDate: "2026-08-21",
    readingTime: "7 min read",
    tags: ["Motion", "Product"],
    blocks: [
      {
        type: "p",
        text: "The best detail transitions are the ones you cannot describe afterwards. The cover you clicked is still on screen, a little larger, and the page around it has changed.",
      },
      { type: "h2", text: "Shared elements" },
      {
        type: "p",
        text: "The browser can do this with view transitions: give the card's cover and the detail page's cover the same name, and the browser moves one into the other. When the platform does not support it, the page still works — it simply arrives without the flourish.",
      },
      {
        type: "code",
        lang: "css",
        lines: [
          [{ text: ".project-cover[data-slug=\"atlas\"] {" }],
          [{ text: "  view-transition-name: " }, { text: "cover-atlas", kind: "string" }, { text: ";" }],
          [{ text: "}" }],
        ],
      },
      { type: "p", text: "Two rules keep it from feeling gimmicky: keep the duration near 300 milliseconds, and never animate more than one element per navigation." },
    ],
  },
];

export function getAdjacentPosts(posts: Post[], slug: string) {
  const i = posts.findIndex((p) => p.slug === slug);
  return {
    previous: i > 0 ? posts[i - 1] : null,
    next: i >= 0 && i < posts.length - 1 ? posts[i + 1] : null,
  };
}
