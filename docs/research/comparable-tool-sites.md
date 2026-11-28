# How comparable PoE tools present themselves

*Research for [#2](https://github.com/rodgons/poe-tracker-site/issues/2) · read 28 Nov 2026 · sources are the tools' own sites, READMEs and download pages, plus GGG's developer docs and forum.*

The question: how do other free Path of Exile 1 companion and overlay tools present themselves? What do they show first, how do they explain the idea, how do they answer "is this allowed?", and how do they present unsigned downloads? The answers feed the POE Tracker landing page, which is a plain announcement of a free fan tool, not a sales page.

## Summary

- **Most tools have no landing page at all.** The GitHub README is the website. Only Awakened PoE Trade and Path of Building Community run a real site, and Sidekick's site is an app shell with nothing to read without JavaScript.
- **What's shown first is a name, a one-line tagline and a picture.** Nobody uses a long pitch. Path of Building: "A powerful build planner for Path of Exile" plus a screenshot. Sidekick: "Price check items, check for dangerous map modifiers, and more!" Awakened PoE Trade's site shows no tagline at all, only a download link and an image.
- **The idea is explained with screenshots, not prose.** APT's README is four labelled screenshots (Gem, Rare, Unique, Currency). PoB's site has three heading + sentence + screenshot blocks. Chaos Recipe Enhancer links a YouTube walkthrough.
- **Almost nobody answers "is this allowed?".** Only two do: Exile-UI and Awakened PoE Trade. Both say plainly that GGG approves no community tool, then explain the rules they follow. Neither promises safety. Everyone else stays silent.
- **Only one tool says up front that its builds are unsigned.** That is Awakened PoE Trade, in a footnote on its download page. No tool mentions SmartScreen or antivirus by name. Poe Lurker and PoE Overlay are signed for free through SignPath.io and credit it.
- **The not-affiliated line is near-universal and uses GGG's exact wording.** GGG's docs require it "in a visible location". APT and Sidekick use it word for word, Exile-UI puts it in bold on line 3, and Chaos Recipe Enhancer puts it right under its logo.
- **The tone runs from personal to promotional.** Exile-UI is the most candid: "a personal toolkit rather than a product". PoB and Poe Lurker are the most promotional ("powerful", "Your build. Your loot. Your rules."). Donation asks are common: APT's supporter banner, Patreon badges, Lurker's "Even $2 can help tremendously".

## What GGG's rules say about presentation

GGG's [developer docs, third-party policy](https://www.pathofexile.com/developer/docs) set rules on how a tool may present itself, beyond what it may do:

- A project may not be presented "in a way that could be construed as it being developed or officially authorised by Grinding Gear Games".
- Tools may not use "our company or game logos in a way that imitates official platforms".
- Public apps must carry "This product isn't affiliated with or endorsed by Grinding Gear Games in any way." in a visible location.
- GGG's IP cannot "be used to generate commercial revenue".
- Overlays may read the screen, clipboard or log only "as long as the user is aware of what you are doing with that data".
- New app registrations: "We are currently unable to process new applications."

The forum gives GGG's informal stance on approval. In [a 2024 thread about APT](https://www.pathofexile.com/forum/view-thread/3474232), Chulainn_GGG said the only tool GGG ever endorsed was Yolomouse, now built into the game. He also said "Many people use Awakened PoE Trade without issue", but "there are aspects about it that I think probably violate the ToS". Another staff reply in the same thread: "we do not encourage the creation or use of any third-party tools".

So no tool can honestly say it is "allowed" or "approved". The defensible move is to state what the tool does and doesn't do, and point to the policy.

## Tool by tool

### Awakened PoE Trade (price checking overlay)

Sources: [site](https://snosme.github.io/awakened-poe-trade/), [download page](https://snosme.github.io/awakened-poe-trade/download), [FAQ](https://snosme.github.io/awakened-poe-trade/faq), [README](https://github.com/SnosMe/awakened-poe-trade).

- **First thing shown:** the logo, name and version (v3.30.102), then a supporter banner ("Updates continue thanks to 71 active and 183 former supporters. Become one of the heroes »"). Below that come **Download** and **Quick Start** links, then one screenshot. The README opens with an icon, the name and badges, then "Download for Windows & Linux".
- **The idea in seconds:** the GitHub tagline "Path of Exile app for price checking". The README shows four screenshots labelled Gem / Rare / Unique / Currency and no prose. The site itself never says what the app does.
- **Is it allowed?** A FAQ entry, "Is this app approved by GGG? Can I get banned for using it?", answers: "There are no approved apps created by community. If app complies with the game ToS, does one server action per button press and doesn't interact with the game client itself (injecting into the process, changing the process memory aka cheats) it can be considered safe. If you get banned, the first action is to Contact Support".
- **Downloads:** a table with one row per build (Windows installer, Windows portable, Linux AppImage, macOS dmg) and columns for automatic updates and startup time. It warns about other download sources: "Any other mirrors are not known to the developer, downloading from them may be unsafe." Unsigned builds get a footnote: "*The app is unsigned, which means you'll have to bypass security warnings on Windows and macOS to open it", with macOS linked to Apple's support page. SmartScreen and antivirus are not named.
- **Tone:** brief and neutral, with a supporter/donation push. Footer: "© 2020-present Alexander Drozdov" and the exact GGG not-affiliated line.

### Exile-UI (AHK overlay, formerly Lailloken UI)

Source: [README](https://github.com/Lailloken/Exile-UI) (the README plus its wiki is the whole web presence).

- **First thing shown:** one sentence: "A light-weight AHK overlay with UI and QoL features for Path of Exile 1 and 2, emphasizing ease-of-use, minimalist design, low hotkey requirements, and seamless integration into the game-client." Line 3 is a bold "This project is not affiliated with or endorsed by Grinding Gear Games (GGG) in any way". Download badges follow straight after.
- **The idea in seconds:** a feature list, each item with a one-line gist, a wiki link and a screenshot table.
- **Is it allowed?** A collapsible "Transparency Notice / Things you should know" lists exactly what the tool does: "reads the game's client.txt log-file…", "sends key-presses to copy item-info…", "checks screen-content `on key-press`…". Then comes "FAQ: has GGG approved this / can I be banned?":
  - "to my knowledge, GGG has never approved any (local) 3rd-party tool"
  - "I can't make any claims about whether you'll get banned or not. All I can say is that I strictly follow GGG's guidelines: creators can be banned for distributing tools that violate the ToS, so it's in my best interest to follow them"
  - "(weak) anecdotal evidence: I have not been banned, nor have I heard of anyone else being banned"
- **Downloads:** three badges (AutoHotkey, the wiki setup guide, a zip of the main branch). Nothing about antivirus, though AHK tools often trip it.
- **Tone:** personal and self-deprecating: "a fun-project by a self-taught hobby-coder", "I view this as a personal toolkit rather than a product, so certain aspects may seem rough around the edges". **This is the closest match to POE Tracker's intended tone.**

### exile-leveling (web leveling guide)

Sources: [README](https://github.com/HeartofPhos/exile-leveling), [app](https://heartofphos.github.io/exile-leveling/).

- **First thing shown:** the site *is* the tool, a client-side app with no landing page, intro or disclaimer in its HTML. The README is for developers only ("Getting Started: npm i…"). Its only tagline is the repo's "Path of Exile Leveling Guide".
- **Is it allowed?** Not addressed. It's a website, so it never touches the game.
- **Tone:** informal and first-person ("I'm not currently taking PRs related to route changes").
- **Takeaway:** a web tool can skip presentation entirely. A downloadable overlay can't.

### Path of Building Community (build planner)

Sources: [site](https://pathofbuilding.community/), [README](https://github.com/PathOfBuildingCommunity/PathOfBuilding).

- **First thing shown:** the hero reads "Path of Building", with the tagline "A powerful build planner for Path of Exile" and a large screenshot. Download buttons come right after (PoE2 first, then PoE1), each with "See all releases".
- **The idea in seconds:** three feature blocks, each a heading phrased as the user's goal plus a screenshot: "Plan out your skill tree", "Which gems would benefit your build the most?", "Build your dream items, and your current self found gear". Then comes a bullet list, "What has the community added so far?". The origin story ("a fork of the original Path of Building by Openarl", "actively maintained by Path of Exile community members") ends with a call to contribute.
- **Is it allowed?** Not addressed. It's offline and never touches the game. The site has **no** GGG not-affiliated line in its footer.
- **Downloads:** direct `Setup.exe` links. The README says "download the install wizard or portable zip". Nothing on signing or antivirus.
- **Tone:** the most promotional of the set ("powerful", "needs your skills!"), but with no funnel.

### poe.ninja (economy and builds site)

- Not reachable for this research: the homepage serves a Cloudflare challenge ("Just a moment…") to scripted requests, and the HTML behind it couldn't be read. It's a web service, not a download, so it has no install or ban question to answer. Other tools mostly cite it as a data source (APT, Exilence Next, Exile-UI acknowledgements).

### Sidekick (price checking companion)

Sources: [README](https://github.com/Sidekick-Poe/Sidekick), [site](https://sidekick-poe.github.io/) (raw HTML).

- **First thing shown:** the README opens with the name and badges (release, downloads, Discord), then the tagline "A Path of Exile and Path of Exile 2 companion tool. Price check items, check for dangerous map modifiers, and more!" The website is a Blazor app. Its HTML holds only that tagline as the meta description and a "Loading…" spinner, so it shows nothing without JavaScript (and nothing to search engines or link previews beyond the meta tag).
- **Is it allowed?** Not addressed.
- **Downloads:** practical Linux and Docker instructions, plus a KDE Wayland permission note: "The first time you price check, KDE asks whether Sidekick can control input devices." That's a good example of warning about an OS prompt before it appears. Nothing on unsigned builds.
- **Disclaimer:** a "Notice" with the exact GGG line.
- **Tone:** casual and welcoming ("We accept most PR and ideas").

### Others checked

- **[Poe Lurker](https://github.com/C1rdec/Poe-Lurker)** (trade overlay): icon and name, then a Patreon appeal, then a download button. Tagline "Ease your trading experience in Path of Exile". Promotional ("Your build. Your loot. Your rules.", "Even $2 can help tremendously"). Signed through SignPath.io's free code signing. No ban statement and no GGG disclaimer.
- **[PoE Overlay Community Fork](https://github.com/PoE-Overlay-Community/PoE-Overlay-Community-Fork)**: the core aspect "is to blend in with the game". It has a structured **Disclosures** block: Client Logs (what it reads), PoE Account Sign-in (optional, what it fetches), Privacy ("does not collect and distribute/communicate any personal data") and a Third-Party Notice ("isn't affiliated with Grinding Gear Games in any way"). Offers installer (auto-update) or portable. Signed via SignPath.io.
- **[Chaos Recipe Enhancer](https://github.com/ChaosRecipeEnhancer/ChaosRecipeEnhancer)**: logo, then the not-affiliated line, then one paragraph on what it does. "There's a lot of features in the app, so we made a video to help you get started." Site at chaos-recipe.com. No ban statement and no signing note.
- **[Exilence Next](https://github.com/viktorgullmark/exilence-next)** (net worth): a one-sentence overview plus a screenshot, then download links and a Patreon badge. No GGG disclaimer and no ban statement.

## Patterns at a glance

| Tool | Own site | First thing shown | "Allowed?" answered | Unsigned stated | GGG line |
|---|---|---|---|---|---|
| Awakened PoE Trade | yes | name, supporters, download | yes (FAQ) | yes (footnote) | yes, exact |
| Exile-UI | README + wiki | one-sentence pitch, bold disclaimer | yes (README FAQ) | n/a (AHK script) | yes, bold |
| exile-leveling | the app itself | the tool | n/a (web) | n/a | no |
| Path of Building | yes | tagline + screenshot | no | no | no |
| Sidekick | JS-only shell | tagline + badges | no | no | yes, exact |
| Poe Lurker | README | Patreon + download | no | signed | no |
| PoE Overlay CF | README | tagline | disclosures only | signed | yes |
| Chaos Recipe Enh. | chaos-recipe.com | logo + disclaimer | no | no | yes |

## Takeaways for the POE Tracker site

1. **Lead with a one-line tagline and one picture of the Corner panel in the game, then the download.** That's the pattern every tool with a site follows (PoB, APT). Use the README's own sentence ("shows which passive points to take next") rather than an adjective like "powerful".
2. **Explain the idea with three short heading + picture blocks, phrased as what the player gets** (PoB's pattern): the next points numbered in the Corner panel, points ticking off by themselves from the log, and the Leveling guide moving on as you enter each area. Use glossary terms. A short clip beats prose, as CRE's video and APT's screenshots show.
3. **Answer "is this allowed?" on the page itself.** Most tools skip it, and that's an easy gap to fill. Copy Exile-UI's honesty and APT's structure:
   - Say plainly that GGG approves no community tools, so no one can promise you won't be banned.
   - Then list what POE Tracker does and doesn't do, as Exile-UI's Transparency Notice and PoE Overlay's Disclosures do. It reads `Client.txt`, the clipboard and its own window. It never reads game memory, injects code, edits game files or sends input to the game. List the exact network requests too.
   - Link GGG's developer-docs policy. POE Tracker can say more than APT or Exile-UI, because it sends **no** key presses at all.
   - Never write "allowed", "safe" or "approved". GGG staff themselves call even APT "probably" in violation in places.
4. **State that the builds are unsigned up front, next to the download buttons, not in a footnote, with the exact steps.** APT is the only tool that mentions it, and only in a footnote. Give the README's steps per OS: right-click → Open and the `xattr` fallback on macOS, "More info → Run anyway" for SmartScreen on Windows, `chmod +x` on Linux. Warn about the Input Monitoring prompt before it appears, as Sidekick does for KDE. Say why the builds are unsigned (a free hobby project), and that updates *are* signed and checked against a built-in key. Free SignPath.io signing (used by Poe Lurker and PoE Overlay) is worth noting as a later option for Windows, not a site task.
5. **Name the official download source** as APT does ("Any other mirrors are not known to the developer…"): GitHub Releases only.
6. **Put GGG's exact not-affiliated sentence in the footer**, word for word: "This product isn't affiliated with or endorsed by Grinding Gear Games in any way." The docs require it in a visible place. Put no GGG logos or art anywhere, and nothing that imitates an official platform.
7. **Tone: closer to Exile-UI than to PoB or Poe Lurker.** First-person-plural or neutral, factual, beta status stated plainly. No donation banner, supporter counts or "powerful". This matches the map's "announcement, not a sales page" note.
8. **Make the page work without JavaScript and give it real meta and Open Graph tags.** Sidekick's JS-only shell shows "Loading…" to anything that doesn't run scripts, which matters for link previews on Reddit and Discord when the page is announced. Plain static HTML already gives you this.
9. **Credit sources the way the ecosystem does.** Every README acknowledges its data sources (RePoE, poe.ninja, PoB). POE Tracker should credit exile-leveling and Exile-UI, as its README already does, which also shows it's part of the community rather than competing with it.

## Sources

- [Path of Exile developer docs: third-party policy](https://www.pathofexile.com/developer/docs)
- [GGG forum: "Is Awakened Poe Trade allowed?" (staff replies, Jan 2024)](https://www.pathofexile.com/forum/view-thread/3474232)
- [Awakened PoE Trade site](https://snosme.github.io/awakened-poe-trade/), [download](https://snosme.github.io/awakened-poe-trade/download), [FAQ](https://snosme.github.io/awakened-poe-trade/faq), [README](https://github.com/SnosMe/awakened-poe-trade)
- [Exile-UI README](https://github.com/Lailloken/Exile-UI) ([raw](https://raw.githubusercontent.com/Lailloken/Exile-UI/main/README.md))
- [exile-leveling README](https://github.com/HeartofPhos/exile-leveling), [app](https://heartofphos.github.io/exile-leveling/)
- [Path of Building Community site](https://pathofbuilding.community/), [README](https://github.com/PathOfBuildingCommunity/PathOfBuilding)
- [Sidekick README](https://github.com/Sidekick-Poe/Sidekick), [site](https://sidekick-poe.github.io/)
- [Poe Lurker README](https://github.com/C1rdec/Poe-Lurker)
- [PoE Overlay Community Fork README](https://github.com/PoE-Overlay-Community/PoE-Overlay-Community-Fork)
- [Chaos Recipe Enhancer README](https://github.com/ChaosRecipeEnhancer/ChaosRecipeEnhancer)
- [Exilence Next README](https://github.com/viktorgullmark/exilence-next)
- poe.ninja: homepage returned a Cloudflare challenge to scripted requests; not read.
- POE Tracker's own [README](https://github.com/rodgons/poe-tracker) and PRODUCT.md, for the product facts in the takeaways.
