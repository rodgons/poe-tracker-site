# Where to announce POE Tracker, and the rules

Research for [#3](https://github.com/rodgons/poe-tracker-site/issues/3), done 2026-11-28. It builds on poe-tracker's [`docs/research/overlay-field-guide.md`](https://github.com/rodgons/poe-tracker/blob/main/docs/research/overlay-field-guide.md), which already covers what GGG's third-party policy allows for tools that touch the game. This file covers **announcing** the tool: naming, the disclaimer, and each channel's rules.

**Gap: Reddit.** reddit.com (including old.reddit and mirrors) refused every automated request in this session, so the subreddit rules below were **not read from the source**. Anything marked *(unverified)* must be checked by the owner on the sidebar / rules page before posting. That takes about five minutes; the checklist is at the end.

## 1. GGG's rules for fan tools and sites

Source: [PoE developer docs](https://www.pathofexile.com/developer/docs), "Developer Guidelines" → "Third-Party Notice", and "API Policies and Third-Party Requirements".

- **No looking official.** "You may not present your project or tool in a way that could be construed as it being developed or officially authorised by Grinding Gear Games. This includes but is not limited to using our company or game logos in a way that imitates official platforms."
- **Disclaimer required.** "Every public or widely available application should include some form of the following statement in a visible location: *This product isn't affiliated with or endorsed by Grinding Gear Games in any way.*"
  - poe-tracker's README currently says: "Path of Exile is a trademark of Grinding Gear Games. This is a fan-made tool, not affiliated with or endorsed by Grinding Gear Games." That is "some form of" the statement and fine. For the site footer and the posts, the simplest choice is GGG's exact sentence (Sidekick's README uses it word for word; Exile-UI uses "This project is not affiliated with or endorsed by Grinding Gear Games (GGG) in any way").
- **No commercial use of their IP.** "As a general rule, we cannot allow our Intellectual Property to be used to generate commercial revenue." Nothing is said about donations or ads. POE Tracker is free, so this doesn't bite; keep it that way (no donation pitch in launch posts either).
- **Names and domains.** Neither the developer docs nor the [Terms of Use](https://www.pathofexile.com/legal/terms-of-use-and-privacy-policy) say anything about "Path of Exile" or "PoE" in a tool's name or domain. Long-standing tools do it openly: Awakened **PoE** Trade, **PoE** Overlay, **Path of** Building, poe.ninja, pathofbuilding.community. The binding rule is the "not official-looking" one above. So "POE Tracker" is in line with community practice as long as the site uses no GGG logo or art and carries the disclaimer. A domain like `poetracker.app` would follow the same practice (still an open question on the map).
- **Linking to pathofexile.com.** ToS clause 24: a link to GGG's site must not use "any Grinding Gear Games logo, trade mark or other proprietary graphic as part of such link without the express prior approval". Plain text links only.
- **GGG never approves tools.** Staff answer every "is tool X allowed?" question with the same line: "we do not encourage the creation or use of third-party tools ... we're unable to guarantee if a tool is allowed or would remain allowed in the future" (e.g. [thread 3474232](https://www.pathofexile.com/forum/view-thread/3474232)). So posts must never say or imply "GGG approved" or "100% safe/bannable-proof". Say what the app does and doesn't do instead.

## 2. Channels, ranked

### 1. r/pathofexile (main announcement)

The largest PoE1 audience and where tools have historically been launched. Evidence from links that tool authors and lists keep to their own launch posts (titles taken from the URL slugs):

| Tool | Post title (slug) |
|---|---|
| Path of Leveling ([repo](https://github.com/karakasis/Path-of-Leveling)) | "Path of Leveling, a tool written in Java with an …" |
| PoE-Leveling-Overlay ([awesome-poe](https://github.com/5k-mirrors/awesome-poe)) | "Zone layout and gem pickup overlay" |
| Mapwatch ([repo](https://github.com/mapwatch/mapwatch)) | "A map stash tab QoL featuring region highlighting" |
| PoE Simulator ([awesome-poe](https://github.com/poe-tool-dev/awesome-poe)) | "I made PoE Simulator, a browser based Simulacrum …" |
| Stashify ([awesome-poe](https://github.com/poe-tool-dev/awesome-poe)) | "Releasing the tool I used to make stash art" |
| Looty ([repo](https://github.com/benjaminjackman/looty)) | "[Tools] Looty: stash searching and gem XP tracking" |
| MercuryTrade ([repo](https://github.com/Exslims/MercuryTrade)) | "Introducing MercuryTrade, the ultimate solution …" |
| PoE Aggregator ([repo](https://github.com/RenuzitV/Trade-Aggregator)) | "Path of Exile Aggregator: a bulk trade alternative" |

Pattern: the tool's name plus a plain description of what it does, often "I made …". Only MercuryTrade's reads like marketing. Scores and comments couldn't be read (Reddit blocked), so how well each post did is not known.

Rules *(unverified, check before posting)*:
- A **"Tool (POE 1)" flair** exists (seen on a post in a web-search snippet; the page itself couldn't be opened). Use it.
- The rules wiki covers civility, brigading and low-effort content ([wiki/rules](https://www.reddit.com/r/pathofexile/wiki/rules), seen only as a search snippet). Whether there is a self-promotion or tool-specific rule (e.g. open-source required, no download links to executables, one post per tool, account age / karma minimum) is **unknown**: read the sidebar.
- Reddit's site-wide norm: a brand-new account whose only post is its own project looks like spam to the filters and to readers. Post from the owner's normal account; reply to comments.

### 2. Discords: The Forbidden Trove and the r/pathofexile server

Awakened PoE Trade's in-app About page points users to exactly these two ([about.vue](https://github.com/SnosMe/awakened-poe-trade/blob/master/renderer/src/web/settings/about.vue)): `discord.gg/tftrove` and `discord.gg/pathofexile`.

- **The Forbidden Trove** ([listing](https://discord.com/servers/the-forbidden-trove-645607528297922560)): about 700k members; names "Tool-Developers" as a core group and has `#tool-dev-chat` and `#feedback-tft-tools`. Best place for a short post and for feedback from people who build tools. Read its rules channel first; most big servers only allow self-promotion in a named channel.
- **Path of Exile 1 & 2** ([listing](https://discord.com/servers/path-of-exile-1-2-174993814845521922)): about 264k members, linked to the subreddit. The public listing shows help, endgame and build channels, no tool or creations channel. Check its rules; it may not allow tool posts at all.

### 3. Official forum (pathofexile.com)

There is **no third-party tools section** on the [forum index](https://www.pathofexile.com/forum). Tool threads go where they fit:
- [General Discussion](https://www.pathofexile.com/forum/view-forum/general-discussion): e.g. "Introducing Bulky - overlay tool for bulk trading" ([thread](https://www.pathofexile.com/forum/view-thread/3793066), 2025).
- [PoE1 Gameplay Help and Discussion](https://www.pathofexile.com/forum/view-forum/gameplay-discussion): e.g. "[Tool] Mappy - Overlay for stash searches" ([thread](https://www.pathofexile.com/forum/view-thread/2751806), 2020) and "Awakened POE Trade for Mac 3.22" ([thread](https://www.pathofexile.com/forum/view-thread/3333212)).

Rules and risks:
- **ToS 10.3**: "Posts advertising or promoting any person or entity or their goods or services without the prior written approval of Grinding Gear Games are not permitted". Free tool threads are plainly tolerated (the examples above stand), but Support moderates them: the Bulky post carries a "[Removed by Support]" mark and was edited by Cameron_GGG. Keep the post free of links GGG might dislike (donations, Discord invites) and expect edits.
- **Reception**: smaller and more suspicious than Reddit. Mappy's replies asked mostly "did you check with support?"; Bulky's thread turned into an argument over AI-written code. Saying plainly what the app does and doesn't touch, and how it was built, heads this off.
- Rank: post here as a second, lower-key copy, not the launch.

### 4. Awesome-lists and GitHub discovery (cheap, permanent)

- **[5k-mirrors/awesome-poe](https://github.com/5k-mirrors/awesome-poe)**: active (a PR adding WebPoB was merged 2026-11-26). Open a PR adding one line under "Tools". Its [contributing.md](https://github.com/5k-mirrors/awesome-poe/blob/master/contributing.md) asks for `[Name](link) - Description.`, describing the kind of tool, no marketing words (easy, simple, powerful…), no "your", not starting with "A"/"An", no numbers, spelling "PoE, Path of Exile, GGG". Suggested line:
  `- [POE Tracker](https://github.com/rodgons/poe-tracker) - Overlay that shows the next passive points from a Path of Building build and ticks them off from Client.txt.`
- **[poe-tool-dev/awesome-poe](https://github.com/poe-tool-dev/awesome-poe)**: has a Leveling table but last pushed 2021; a PR there will probably sit unmerged. Optional.
- **poe-tracker's own repo** has no description, homepage or topics. Add a one-line description, the site URL as homepage, and the topics `pathofexile`, `pathofexile-tools`, `poe`, `path-of-building`; GitHub's [pathofexile-tools topic page](https://github.com/topics/pathofexile-tools) is how many people browse tools.
- The [poewiki](https://www.poewiki.net/) has a third-party tools page, but it blocked automated reads (bot protection), so whether and how tools get listed there is not checked.

### 5. r/PathOfExileBuilds

Build-focused. Its rules page couldn't be read *(unverified)*. A leveling tool that works from PoB builds is on topic, but a second launch post there right after r/pathofexile reads as cross-posting. Better: answer existing "how do I follow my PoB while levelling?" questions with a link when it actually answers them, or post there only if the rules explicitly allow tools.

### 6. Content creators

No primary source sets rules here; it's a judgment call. Leveling-guide creators get tool pitches constantly, and the map's tone rules out cold pitching. Don't contact creators at launch. If one picks it up on their own, fine. The owner could mention the app once in a relevant creator Discord's tools channel, if that server has one.

## 3. Recommended post format (Reddit; adapt for Discord and forum)

**Title** (plain, name plus what it does, no hype, no league):
> I made POE Tracker, a free open-source overlay that shows your next passive points from a PoB and ticks them off as you level

**Body**, in this order, short:
1. One sentence on what it is, plus a GIF or short clip of the Corner panel ticking a point off in game (the strongest single thing in any tool post).
2. How it works, 3–4 bullets: paste PoB → pick Tree spec → ⌥/Alt+P in game; points tick off from `Client.txt`; Leveling guide and Gem panel.
3. **What it doesn't do** (answers the inevitable "is this bannable?"): reads only `Client.txt`, the clipboard and your public profile; never reads game memory, injects code, edits game files or sends input to the game. Say "GGG doesn't approve tools, so judge for yourself", never "safe" or "allowed".
4. Honest status: free, GPL-3.0, unsigned v0.x beta; tested on macOS; Windows tested once (after the smoke test); Linux untested.
5. Links: website, GitHub releases. Credit exile-leveling and Exile-UI, whose data it uses.
6. Ask for feedback and bug reports (GitHub issues).
7. Footer: "This product isn't affiliated with or endorsed by Grinding Gear Games in any way."

Post it yourself, from your usual account, at a time you can answer comments for the first couple of hours.

## 4. Owner's pre-post checklist (the parts that couldn't be verified)

- [ ] r/pathofexile: read the sidebar rules; confirm the tool flair's exact name; check for a self-promotion, tool or download-link rule and any account-age minimum.
- [ ] r/PathOfExileBuilds: read the rules; post there only if tools are explicitly allowed.
- [ ] TFT and the r/pathofexile Discord: read each rules channel; find where tool posts are allowed.
- [ ] poewiki third-party tools page: see whether tools are listed and how.

## Sources

- PoE developer docs, third-party policy and notice: https://www.pathofexile.com/developer/docs
- PoE Terms of Use (clauses 10.3, 24): https://www.pathofexile.com/legal/terms-of-use-and-privacy-policy
- PoE forum index: https://www.pathofexile.com/forum
- Forum tool threads: [Bulky](https://www.pathofexile.com/forum/view-thread/3793066), [Mappy](https://www.pathofexile.com/forum/view-thread/2751806), [Chromatic PoE](https://www.pathofexile.com/forum/view-thread/3676480), [APT for Mac](https://www.pathofexile.com/forum/view-thread/3333212); staff stance: [3474232](https://www.pathofexile.com/forum/view-thread/3474232)
- Disclaimers in comparable repos: [Sidekick README](https://github.com/Sidekick-Poe/Sidekick), [Exile-UI README](https://github.com/Lailloken/Exile-UI)
- Awakened PoE Trade About page (community links): https://github.com/SnosMe/awakened-poe-trade/blob/master/renderer/src/web/settings/about.vue
- Awesome-lists: https://github.com/5k-mirrors/awesome-poe (and its contributing.md), https://github.com/poe-tool-dev/awesome-poe
- Reddit post titles: URL slugs linked from the repos named in the table (found with GitHub code search for `reddit.com/r/pathofexile/comments`)
- Discord listings: [The Forbidden Trove](https://discord.com/servers/the-forbidden-trove-645607528297922560), [Path of Exile 1 & 2](https://discord.com/servers/path-of-exile-1-2-174993814845521922)
