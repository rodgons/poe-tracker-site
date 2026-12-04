# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS with no framework and no build step, deployed to GitHub Pages by a GitHub Action (owner's decision, 2026-11-28). Small, plain JS only where a page needs behaviour (such as the live demo).

## Users

Path of Exile 1 players who come across a link to POE Tracker on Reddit, in a Discord or on a tool list. They level characters from a Path of Building build: league starters, alts, or a guide's PoB. They arrive cold and sceptical, often on a phone, and give the page a few seconds.

Their job on the site: understand what the app does, judge whether it fits how they play (they follow a PoB build), judge what it touches in the game, and download it.

## Product Purpose

The site announces [POE Tracker](https://github.com/rodgons/poe-tracker), a free, open-source companion app for PoE1 that shows which passive points to take next, right inside the game. It explains the idea at a glance and gets the right players to install it.

Success: a visitor who levels from a PoB build installs it; anyone else leaves quickly knowing it isn't for them. Nothing is sold, and nobody signs up.

## Positioning

Three things together, which a second-screen PoB or a generic overlay can't truthfully claim:

1. **It tracks itself.** Taken points tick off by themselves from the game's own `Client.txt` log, with no input from the player.
2. **It lives inside the game.** The Corner panel shows only inside the Path of Exile window, toggled by a hotkey.
3. **It stays plainly within limits.** It reads the log, the clipboard and its own window only. It never reads game memory, injects code, changes game files or sends key presses to the game.

## Operating Context

- Visitors arrive from an r/pathofexile "Tool" post, The Forbidden Trove or r/pathofexile Discords, the PoE forum, or the awesome-poe list. Link previews (Open Graph) are often the first thing seen.
- Downloads are unsigned builds on GitHub Releases (macOS `.dmg`, Windows `-setup.exe`, Linux `.AppImage`), each with its own "open it anyway" step. macOS asks for Input Monitoring on first run. Updates install themselves and are signed.
- Status: beta (v0.x). macOS tested; Windows and Linux built in CI and being tested.

## Capabilities and Constraints

- App vocabulary comes from poe-tracker's `GLOSSARY.md` and must be used as written there: Corner panel, Mini-tree, Tree spec, Next points, Guide panel, Gem panel, Leveling guide, Loadout, Main window, Client log, Run timer, Shop search.
- What the site says, agreed in the "What is the site's core pitch?" ticket (rodgons/poe-tracker-site#4):
  - the one-liner: "A free companion app for Path of Exile 1 that shows which passive points to take next, right inside the game";
  - who it's for;
  - "Free and open source (GPL-3.0). No account, no ads.";
  - three blocks, in order: next points in the game, it keeps up by itself, the rest of the levelling;
  - a "What it does and doesn't touch" section;
  - an honest beta line beside the downloads.
- The page never says the app is "safe", "allowed" or "approved". It says GGG approves no third-party tool, then lists exactly what the app does and never does, and links GGG's policy.
- The footer carries GGG's sentence word for word: "This product isn't affiliated with or endorsed by Grinding Gear Games in any way." GitHub Releases is named as the only official download.
- No analytics, tracking scripts or ads. English only.
- Undecided: a custom domain; whether a guide or FAQ page is needed beyond the landing page.
- Staying current with releases: the Pages deploy stamps the latest release's version and download links into the page and reruns every 6 hours; `site.js` refreshes both again in the visitor's browser. Feature copy is still updated by hand when a release adds something worth saying.

## Brand Commitments

- The site shares the app's identity (owner, 2026-11-28): the name POE Tracker, Path of Exile's colour palette as used in poe-tracker's `ui/theme.css`, and the app's bundled fonts (Cinzel for headings, Source Sans 3 for text; SIL OFL).
- Never use GGG's art, textures, logos or other assets. Gem pictures appear only where they appear in the app itself, in real screenshots.
- Voice: an announcement of a free fan tool by the player who made it. Plain and factual: no hype words, no urgency, no sales funnel, no donation banners.
- Credit Cyclon's Definitiv Guide (the Leveling guide's route) and exile-leveling (area, quest and gem data). The zone layouts traced from Exile-UI were removed from the app in v0.16.0, so Exile-UI is no longer credited.

## Evidence on Hand

- Real product: poe-tracker's `README.md`, `PRODUCT.md`, `CHANGELOG.md` and its `ui/` code, including `minitree.js`, which draws the Mini-tree.
- Real screenshots and a short clip will be captured in game by the owner on macOS, from a shot list.
- Approved: a live, interactive demo of the Corner panel's Mini-tree, drawn with the app's own code from a sample build, clearly labelled as a demo.
- There are no users, testimonials, download counts, reviews or endorsements. Never invent them, and never imply GGG approves the app.

## Product Principles

1. **Show the mechanism, don't describe it.** Seeing the Mini-tree tick off a point explains more than any sentence.
2. **Honesty is the pitch.** Beta status, unsigned builds and exactly what the app touches are stated up front, not hidden.
3. **Respect a sceptical visitor's few seconds.** Within one screen they know what it is, whether it's for them, and where to get it.
4. **Nothing to sell.** No funnel, account, tracking or hype; a link and the facts.

## Accessibility & Inclusion

Readable on phones (many visitors arrive from a Reddit or Discord app); text contrast at least WCAG AA on the dark palette; the demo works with mouse, touch and keyboard, and nothing depends on it, since the same facts are in the text.
