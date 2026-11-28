---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Landing page (index.html)

Mode: Persuade, in the voice of a plain announcement (no hype, no funnel).
Audience: PoE1 players arriving cold from Reddit or Discord, often on a phone, who level from a PoB build.
Job: understand what POE Tracker does, judge fit and what it touches, download it.
Content: the copy agreed in rodgons/poe-tracker-site#4; real screenshots to come from the owner (placeholders until then, each labelled with its shot); a labelled live demo of the Corner panel's Mini-tree built from the app's own minitree.js and a sample Marauder spec.
Constraints: static HTML/CSS plus small JS; GGG's not-affiliated sentence word for word; never "safe/allowed/approved"; no tracking; no GGG art.

## Direction contract

THESIS: The page is a passive-tree path. One path line runs down the page through five numbered nodes, each a section, and the page treats its reader the way the Corner panel treats a player: the next point is numbered, taken ones turn gold. It refuses the split hero with a row of feature cards below it.

OWN-WORLD: The app's world. Near-black scene ground, bronze card edges, gold (#d9b45a) for taken, Magic blue (#8888ff) numbered badges with monospace numerals for next, dashed tan lines for later. Cinzel headings, Source Sans 3 text. Nodes are drawn with the tree's own shapes and sizes (class start ring, small, notable, keystone). No cards for structure; sections hang off the path.

STORY: The visitor sees the one-liner beside a working Corner panel and takes a point themselves. Scrolling, they read in the game, keeps up by itself, the rest of the levelling, what it does and doesn't touch, and reach download as node 5. They download the build for their OS.

FIRST VIEWPORT: Left: the class start node on the path rail beside the wordmark, the one-liner in Cinzel at display size, the for-whom line, the primary "Download for <OS>" button with "Free · GPL-3.0 · No account · Beta" under it. Right: the Corner panel demo at its in-game scale (about 360px wide, matching the app's Corner panel), labelled Demo, with a "Take point 1" action and a one-line Client.txt readout beneath. The path leaves the start node and runs down past the fold toward node 1.

FORM: Tree-path page, 5th of 7 on my ordered list, dealt by the roll. seed:689ecbc8667fbc18. Signature interaction: as each section reaches the middle of the viewport, its node turns from a blue numbered badge into a gold taken point and the path segment above it fills gold, and the badge numbers on the nodes still ahead count down, exactly like Next points. Motion grammar: one exponential ease-out fill per node, nothing else animates on scroll; reduced motion shows the states without transition.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
