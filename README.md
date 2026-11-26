# Erik's Reptile Edventures — portal (prototype for approval)

Main portal for Erik Callender's projects: the Menghayati! games, the Menghayati! Wildlife Kids Cards and
the Menghayati! PBS series. Static site (HTML + Bootstrap + small JS), ready for GitHub Pages.

## Pages
| File | What it shows |
|------|---------------|
| `index.html` | Home: hero, projects, Season 3, "since 2011", programs, quote, partners and supporters |
| `games.html` | The four games (real in-game screenshots), Play / Download APK, the studios that created them |
| `cards.html` | Wildlife Kids Cards: one big card on a stage with arrows (tap to flip), collection below |

## Folder structure
```
site-portal/
├─ index.html  games.html  cards.html   one file per page
├─ .nojekyll                             GitHub Pages: serve files as they are
└─ src/
   ├─ css/
   │  ├─ base.css        tokens (Menghayati palette), typography, Bootstrap overrides (radius 0)
   │  ├─ components.css  header, buttons, tags, frames, tiles, logo strips, footer
   │  └─ cards.css       card stage, flip, collection
   ├─ js/
   │  ├─ utils.js        fetchJSON + safe DOM helpers (no innerHTML)
   │  ├─ layout.js       header + footer for every page (one source)
   │  ├─ games.js        renders src/data/games.json
   │  └─ cards.js        renders src/data/cards.json (stage + collection)
   ├─ data/
   │  ├─ games.json      names, poster blurbs, screenshots, links
   │  └─ cards.json      card images + alt text transcribed from the cards
   └─ images/
      ├─ brand/          Erik's logo, Menghayati logo, Species Adventures logo, favicon
      ├─ photos/         photos and show art from edventureshow.com
      ├─ cards/          620x800 card images (same size, same corners)
      ├─ games/          in-game screenshots
      ├─ creators/       White Rabbit Animation Studio, WKCI, VR Quest
      ├─ partners/       partners and supporters shown on edventureshow.com
      └─ stickers/       die-cut stickers cut from Erik's "Menghayati! Species of our World! Animal-Stickers"
                         sheet, plus the Erik badge from the Menghayati Costa Rica artwork
```
Source files, tools and reviews live outside the site in `../site-review/` (not deployed).

## Design rules (from the client)
- No rounded corners, no gradients, no emoji, no generated images — real photos and Erik's own art only.
  (`base.css` forces `border-radius: 0` on everything, including Bootstrap. The cards keep their printed rounded
  corners because that is the card artwork itself.)
- Menghayati palette: royal blue `#004AAD`, lavender `#4C60AC`, forest green `#196935`, yellow `#FFCF00`, lime `#85BC33`.
- Fonts: Lilita One (headings) and Nunito (text), from Google Fonts.

## Text
Sentences come from: edventureshow.com (home and About), pbs.org/show/menghayati, the Menghayati A4 poster, the
printed cards, the games' own credits screen ("CREATED BY"), or copy given by the client ("Test your knowledge
about the humpback whale"). The poster's "Whale 360 Experience" and "Turtle 360 Experience" are the games now
called Whale Encounter and Turtle Encounter, so their poster lines are used for them.
Edits to source text: capitalisation of some headings and buttons; "READ All EPISODE 1 CARDS. Then ask your adult
to SCAN to watch us on: PBS" written in sentence case without the colon. Source typos are kept as they are.
Interface labels that are not source text: Games, Play, Download APK, Learn more, Skip to content, the alt texts.

## Stickers
Built by `../site-review/tools/stickers.py` from Erik's existing art only (nothing generated): each animal is cut
from the sticker sheet, then given a white die-cut border and a thin outline. Placed per section with inline
`--w` (width), `--r` (rotation) and position; they shrink or hide on phones (`.hide-md`, `.hide-sm`).

## Cards
Five real Wildlife Kids Cards, each with front and back: Humpback Whale (Season 3), Belted Chameleon, Edwards Sifaka
Lemur, Madagascar Tree Boa and Madagascar Red Eyed Frog (Season 1). Sources are the client's flat 1545x1999 card
files; `../site-review/tools/export-cards.ps1` turns each into a 620x800 JPG with the same rounded mask, flattened on
the stage blue. To add a card: export it the same way and add an entry to `src/data/cards.json` (`"repeat": n` shows
a card n times in the collection).

## Preview locally
```powershell
python -m http.server 5500 --directory .
```
Open http://localhost:5500/ (pages load JSON, so `file://` does not work).

## Deploy (GitHub Pages)
Push the contents of this folder to a repository, then Settings → Pages → deploy from branch `main` / root.
**Game links:** "Play" points to the versions live today on GitHub Pages (`ninaji.github.io/...`). When the cPanel
hosting is up, copy each `playFinal` into `play` and set `apkReady: true` in `src/data/games.json` — until then the
Download APK buttons are shown disabled. Bump the `?v=` number in the HTML when CSS/JS/JSON change.
