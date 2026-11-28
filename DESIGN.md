---
name: POE Tracker
description: The site for a free Path of Exile 1 companion app, drawn as a passive-tree path in the app's own world.
colors:
  alloc: "#d9b45a"
  alloc-hover: "#e7c574"
  alloc-light: "#ecd08a"
  alloc-bg: "rgba(217, 180, 90, .11)"
  next: "#8888ff"
  next-bg: "rgba(136, 136, 255, .13)"
  refund: "#e8574b"
  scene: "#0b0a08"
  scene2: "#1c1914"
  card: "#15130f"
  other: "#2a251e"
  ink: "#e6dcc8"
  dim: "#bcb197"
  plan: "#a29785"
  faint: "#554a3b"
  line: "#73644d"
  edge: "#463c2f"
  frame: "#6e5a3a"
typography:
  display:
    fontFamily: "Cinzel, Trajan Pro, Georgia, serif"
    fontSize: "clamp(2.3rem, 4.6vw, 3.9rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cinzel, Trajan Pro, Georgia, serif"
    fontSize: "clamp(1.7rem, 3vw, 2.3rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.01em"
  title:
    fontFamily: "Cinzel, Trajan Pro, Georgia, serif"
    fontSize: "1.05rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "0.03em"
  wordmark:
    fontFamily: "Cinzel, Trajan Pro, Georgia, serif"
    fontSize: "1.05rem"
    fontWeight: 700
    letterSpacing: "0.14em"
  panel-title:
    fontFamily: "Cinzel, Trajan Pro, Georgia, serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.04em"
  lede:
    fontFamily: "Source Sans 3, -apple-system, Segoe UI, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Source Sans 3, -apple-system, Segoe UI, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Source Sans 3, -apple-system, Segoe UI, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.1em"
  numeral:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
    fontFeature: "tnum"
rounded:
  bar: "2px"
  tag: "3px"
  key: "4px"
  control: "6px"
  panel: "8px"
  point: "50%"
spacing:
  gutter: "24px"
  gutter-phone: "16px"
  rail: "76px"
  rail-phone: "40px"
  node: "34px"
  node-phone: "28px"
  column-gap: "56px"
  section-top: "72px"
  section-bottom: "96px"
  ledger-cell: "1.4rem 1.6rem"
components:
  button-primary:
    backgroundColor: "{colors.alloc}"
    textColor: "{colors.scene}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.7em 1.4em"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.alloc-hover}"
    textColor: "{colors.scene}"
  button-download:
    backgroundColor: "transparent"
    textColor: "{colors.alloc}"
    rounded: "{rounded.control}"
    padding: "0.7em 1.4em"
    height: "44px"
  button-download-hover:
    backgroundColor: "{colors.alloc-bg}"
    textColor: "{colors.alloc-light}"
  button-demo:
    backgroundColor: "{colors.scene2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 1em"
    height: "40px"
  next-badge:
    backgroundColor: "{colors.next}"
    textColor: "{colors.scene}"
    typography: "{typography.numeral}"
    rounded: "{rounded.point}"
    size: "24px"
  path-node-next:
    backgroundColor: "{colors.scene}"
    textColor: "{colors.scene}"
    rounded: "{rounded.point}"
    size: "{spacing.node}"
  path-node-taken:
    backgroundColor: "{colors.alloc}"
    rounded: "{rounded.point}"
    size: "{spacing.node}"
  path-node-keystone:
    backgroundColor: "{colors.scene}"
    rounded: "{rounded.point}"
    size: "49px"
  path-start:
    backgroundColor: "{colors.scene}"
    rounded: "{rounded.point}"
    size: "52px"
  path-dot:
    backgroundColor: "{colors.scene2}"
    rounded: "{rounded.point}"
    size: "12px"
  beta-tag:
    backgroundColor: "{colors.next-bg}"
    textColor: "{colors.next}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "0.3em 0.55em"
  corner-panel:
    backgroundColor: "{colors.scene}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "12px 14px"
    width: "360px"
  logline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
  key-cap:
    backgroundColor: "{colors.scene2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "0.05em 0.4em"
---

# Design System: POE Tracker

## Overview

**Creative North Star: "The Passive Path"**

The site is a passive-tree path drawn in the app's own world. One rail runs down the left of the page from a class start ring through five section nodes, and the page treats its reader the way the Corner panel treats a player: the points ahead carry Magic-blue numbered badges, the points behind turn solid gold, and the path beyond is dashed tan. Everything hangs off that rail; there are no cards for structure.

The ground is near-black, almost the game's own scene, with warm bronze edges and parchment ink. Colour is state, never decoration: gold means taken, blue means next, tan means later, red means never. The type pairs Cinzel's carved Roman capitals for headings with Source Sans 3 for reading, and monospace only for numerals, keys and log lines, the three places where the app itself is literal.

Density is calm and editorial: generous section padding, two-column sections that collapse to one, line lengths held to 62 to 70ch. The one scroll animation is the path filling gold as each section reaches the reading line.

**Key Characteristics:**
- A single vertical path rail with nodes drawn at the passive tree's own shapes and relative sizes (start ring, small point, notable, keystone).
- State colours borrowed one-to-one from the app: gold taken, blue next, dashed tan later, red refund or never.
- Flat near-black surfaces separated by thin bronze rules, not boxes.
- Cinzel headings, Source Sans 3 text, monospace numerals.
- One exponential ease-out for every state change; reduced motion drops all transitions.

## Colors

The palette is Path of Exile's, taken from the app's `ui/theme.css`: a near-black scene, bronze frames and parchment ink, with three hues that only ever mean a state.

### Primary
- **Allocated Gold** (#d9b45a): a taken point. The filled path, taken nodes, the class start ring, the wordmark, links, section sub-heads and the primary download button. Its brighter steps, **Hover Gold** (#e7c574) on filled buttons and **Pale Gold** (#ecd08a) on links and ghost buttons, are its only hover states. **Gold Wash** (11% gold) backs a hovered ghost download button.

### Secondary
- **Magic Blue** (#8888ff): the next point. Numbered badges on path nodes and in the Mini-tree, the solid segment from the last taken node to the next, the small points on the way to it, the focus ring, text selection (at 35%), and the Beta tag (with **Blue Wash**, 13% blue, behind it).

### Tertiary
- **Refund Red** (#e8574b): refunds in the Mini-tree and the "It never" column of the ledger, where its crossed marks and heading stand for what the app never does.

### Neutral
- **Scene** (#0b0a08): page ground and the hollow inside of untaken nodes. The demo panel sits on it at 96%.
- **Scene Raised** (#1c1914): control and key-cap surfaces, small planned points, the skip link.
- **Card** (#15130f): the log line and screenshot slots, the only filled insets.
- **Unchosen** (#2a251e): Mini-tree points outside the spec.
- **Ink** (#e6dcc8): headings, lede, ledger items, anything the reader must read first (14:1).
- **Dim** (#bcb197): section copy and secondary text (9:1).
- **Plan** (#a29785): tertiary text, captions, notes, footer, and the dashed later path (6:1).
- **Faint** (#554a3b): the empty track of the progress bar. Never text.
- **Line** (#73644d): control borders, key caps, the screenshot slot's dashed border, the scrollbar thumb (3.2:1).
- **Edge** (#463c2f): the rules that divide the ledger, the download columns, the footer and the log line.
- **Frame** (#6e5a3a): the bronze border of the Corner panel only.

### Named Rules
**The State Is The Colour Rule.** Gold, blue, tan and red each name one state (taken, next, later, never or refund) and are used for nothing else. A new element earns gold only if it is taken, done, or the primary action; blue only if it is next or focus.

**The Never Text On Faint Rule.** Faint (#554a3b) is a track colour. Text sits on Plan or brighter.

## Typography

**Display Font:** Cinzel (with Trajan Pro, Georgia, serif), bundled variable woff2, weights 400 to 900.
**Body Font:** Source Sans 3 (with -apple-system, Segoe UI, system-ui, sans-serif), bundled variable woff2.
**Label/Mono Font:** the system monospace (ui-monospace, SF Mono, Menlo, Consolas).

**Character:** Cinzel's inscriptional capitals carry the game's voice in headings only; Source Sans 3 keeps every sentence plain and readable on a phone. Monospace marks the literal: badge numerals, key caps, file names and log lines.

### Hierarchy
- **Display** (600, clamp(2.3rem, 4.6vw, 3.9rem), 1.15, -0.01em): the one-liner in the first viewport only, held to 14ch. 2.1rem on phones.
- **Headline** (600, clamp(1.7rem, 3vw, 2.3rem), 1.15): each section's heading beside its node.
- **Title** (600, 1.05rem, 0.03em, gold): sub-heads inside a section, such as the ledger columns. Download system names use the same face at 1.3rem in ink.
- **Wordmark** (700, 1.05rem, 0.14em, uppercase, gold): the product name beside the class start ring. Line height matches the start node so the two sit level.
- **Panel title** (700, 15px, 0.04em, gold): the Corner panel's heading, as in the app.
- **Lede** (400, 1.2rem, 1.55): the sentence under the display line, 36ch.
- **Body** (400, 18px, 1.6; 17px on phones): all reading text, 62ch in sections, 70ch in wide sections.
- **Label** (700, 0.72rem, 0.1em, uppercase): the Beta tag only.
- **Numeral** (600 monospace, 15px; 12 to 16px by context): badge numbers on nodes, the demo button and the Mini-tree.

### Named Rules
**The Carved Heading Rule.** Cinzel is for headings, the wordmark and the panel title. It never sets a sentence of body copy or a button label; buttons are Source Sans 3 at 600 to 700.

**The Literal Mono Rule.** Monospace appears only where the app or game is literal: numerals in badges, keys, file names, and `Client.txt` lines.

## Layout

The page is a single 1180px column with the path rail (76px) reserved down its left edge inside a 24px gutter; content starts after the rail. The first viewport is a two-column grid (1.05fr / 0.95fr, 56px gap) with the copy left and the demo Corner panel right, at least the viewport tall up to 920px. Each section is a two-column grid (1fr / 1.1fr, 56px gap) of copy and a screenshot, padded 72px above and 96px below, with its node set level with the heading. Wide sections (what it touches, download) span both columns and split into three equal columns divided by vertical rules.

At 960px both grids collapse to one column (40px and 28px gaps, 56/64px section padding) and the demo aligns left. At 720px the rail narrows to 40px, nodes shrink to 28px, small points to 9px, the start ring to 38px, the gutter to 16px, body text to 17px, and the three-column ledger and download systems stack with horizontal rules between rows. The path survives at every width.

**The Rail Owns The Left Rule.** Nothing but the path lives in the rail column, and every section's content starts to its right.

## Elevation & Depth

The system is flat and tonal. Depth comes from the near-black ground and thin bronze rules; shadows are small, dark and close, and only lift objects that are held or pressed: the primary button, the Corner panel and key caps. There are no glows and no coloured shadows.

### Shadow Vocabulary
- **Button rest** (`box-shadow: 0 2px 6px rgba(0, 0, 0, .5)`): filled gold buttons.
- **Button hover** (`box-shadow: 0 4px 12px rgba(0, 0, 0, .55)`): with a 1px lift.
- **Panel** (`box-shadow: 0 2px 8px rgba(0, 0, 0, .55)`): the demo Corner panel, as in game.
- **Key cap** (`box-shadow: 0 1px 2px rgba(0, 0, 0, .6)`): keyboard keys in text.
- **Lead ring** (`box-shadow: 0 0 0 1.5px var(--ink) inset`): marks badge 1, the very next point, on the path node and the demo button, matching the Mini-tree's ink-ringed first badge.

### Named Rules
**The Rules Not Boxes Rule.** Groups are divided by 1px Edge rules, not enclosed in cards. The only bordered containers are the Corner panel (it is the app's own), the log line, and screenshot frames.

## Shapes

Circles belong to the tree: every node, small point, badge and ledger bullet is a full circle, and node sizes follow the passive tree's ratios (start ring 52px, notable 34px, keystone 1.45 times a notable, small point 12px). The rest of the form language is softly squared: 2px on the progress bar, 3px on the Beta tag, 4px on key caps, 6px on buttons, controls and the log line, 8px on the Corner panel and screenshots. Lines carry state through stroke as well as hue: the taken path is a solid 4px gold line, the next segment a solid 3px blue line, the later path a 2px dashed tan line at 55%; a planned node beyond the numbered five is dashed tan. The "never" mark is a small red cross, the same mark the Mini-tree uses for a refund.

## Components

### Path Rail and Nodes (signature)
The page's spine. A rail of three stacked lines (later, next, taken) joins the class start ring, five section nodes and two small points in each gap.
- **Class start:** a 52px ring, Scene fill with a 3px gold stroke around a solid gold core. Always taken.
- **Ahead:** a 34px hollow circle with a 2.5px blue border holding a 24px blue badge with its number in Scene monospace. Numbers count down from 1 at the next section; badge 1 carries the inset ink lead ring.
- **Taken:** the node fills solid gold and its badge shrinks to 40% and fades out.
- **Keystone:** Download, node 5, is 1.45 times the size with a 3px border and a 30px badge.
- **Small points:** 12px circles between nodes: gold behind the reader, blue-bordered on the way to the next node, Scene Raised with a tan border beyond.
- **Behaviour:** when a section's node crosses 58% of the viewport height, it turns taken, the gold line grows to it, the blue segment moves on to the next node, and the remaining badges renumber. Node colours change over 0.5s, badges over 0.45s, the lines over 0.7s, all on one exponential ease-out (cubic-bezier(.16, 1, .3, 1)). Decorative and `aria-hidden`; the sections carry the content.

### Corner Panel Demo (signature)
The app's Corner panel at in-game scale (up to 360px), drawn by the app's own Mini-tree code from a sample build, labelled Demo in its caption.
- **Frame:** Scene at 96%, 1px bronze Frame border, 8px radius, 12/14px padding, panel shadow.
- **Head:** gold Cinzel panel title left; character and taken/total count right in 13px Dim tabular numerals.
- **Progress bar:** 5px Faint track with a gold fill that grows over 0.5s.
- **Mini-tree:** taken points solid gold on solid gold edges; next points hollow with a blue stroke, blue edges and numbered blue badges with blue names; later points Scene Raised on dashed tan edges; unchosen points in Unchosen at 70% size. Points recolour over 0.4s. Clicking a numbered badge takes the next point.
- **Legend:** 13px Dim, with swatches for next (numbered badge), taken (gold dot) and later (dashed tan line); it reads "Spec complete" in gold at the end.
- **Controls:** "Take point" with a 20px blue lead badge, and "Start over", which appears once a point is taken. When the spec is done, "Take point" disables at 50% opacity.
- **Log readout:** "Client.txt" in Dim 600 beside the allocation line in monospace; the line turns gold when fresh. Polite live region.

### Buttons
- **Shape:** gently squared (6px).
- **Primary:** solid gold with Scene text, Source Sans 3 700 at 1rem, at least 48px tall, padded 0.7em 1.4em, with the button rest shadow. It names the visitor's system ("Download for macOS").
- **Hover / Focus:** Hover Gold, a 1px lift and the hover shadow over 0.2s; it settles back on press. Focus is the global 2px blue outline at 3px offset.
- **Download (ghost):** the same shape at 44px and 0.95rem, transparent with gold text and a gold border; hover fills it with Gold Wash and Pale Gold text. The column for the visitor's own system gets the filled primary treatment.
- **Demo control:** Scene Raised with a 1px Line border, Ink text at 600 0.95rem, 40px tall; hover turns the border blue over a dark violet ground (#221f2e).
- **Text link:** gold, 600, underlined at 1px with 0.2em offset; hover Pale Gold.

### Beta Tag
A small blue status tag: uppercase Source Sans 3 700 at 0.72rem with 0.1em tracking, blue text on Blue Wash with a 1px blue border and 3px radius. It always sits beside the version, in the first viewport facts line and in the download status line.

### Ledger (what it touches)
A three-column list under a single top and bottom Edge rule, columns divided by vertical Edge rules, no fills. Column titles are gold Title headings, except "It never", which is Refund Red. Items are Ink with a 0.62em gold dot for what the app reads and fetches, and a 0.7em red cross for what it never does. Stacks to rows on phones.

### Download Systems
The same ruled three-column grammar as the ledger: one column per system with its name (Cinzel 1.3rem Ink), a Plan status line (tested or being tested, and the file type in code), a ghost download button, and a numbered Dim list of first-run steps at 0.92rem. The visitor's own system is marked by its filled button; no column is boxed or highlighted otherwise.

### Log Line and Key Caps
- **Log line:** a game log line set in monospace Ink on Card, 1px Edge border, 6px radius, 14/16px padding, wrapping rather than scrolling.
- **Key caps:** inline keys in monospace on Scene Raised, 1px Line border, 4px radius, key-cap shadow.

### Screenshot Slots
Until real captures land, each section's figure is a 16:10 Card slot with a 1px dashed Line border, 8px radius and a centred Plan sentence naming the shot to come. Real screenshots and clips take the same 8px radius with a 1px Edge border.

### Footer
Centred Plan text at 0.88rem under a single Edge rule: credit line, then GGG's non-affiliation sentence.

## Do's and Don'ts

### Do:
- **Do** hang every section off the path rail with one node, and keep node sizes in the tree's ratios (start 52px, notable 34px, keystone 1.45x, small 12px).
- **Do** use gold (#d9b45a) only for taken, done or the primary action, and blue (#8888ff) only for next and focus.
- **Do** draw later paths dashed tan and taken paths solid gold, so state reads without hue.
- **Do** divide groups with 1px Edge (#463c2f) rules in ruled columns, as the ledger and download systems do.
- **Do** run every state change on the one ease, cubic-bezier(.16, 1, .3, 1), and drop all transitions under reduced motion.
- **Do** set numerals, keys and log lines in monospace, and headings in Cinzel 600.
- **Do** keep reading text at Plan (#a29785) or brighter on the dark ground.

### Don't:
- **Don't** build a split hero with a row of feature cards below it; sections hang off the path.
- **Don't** box content in cards for structure; the only bordered containers are the Corner panel, the log line and screenshot frames.
- **Don't** animate anything else on scroll; the node fill is the only scroll motion.
- **Don't** use GGG's art, textures, logos or other assets; the world is drawn from the palette, the bundled fonts and the tree's geometry.
- **Don't** set body copy or button labels in Cinzel.
- **Don't** use Faint (#554a3b) for text.
