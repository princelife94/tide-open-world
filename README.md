# The Tidelands

![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg) ![rank](https://make.fun/badge/best-open-world-game-20261224-0000/princelife94/tide-open-world/rank.svg) ![reward](https://make.fun/badge/best-open-world-game-20261224-0000/princelife94/tide-open-world/reward.svg)

Entry for [make.fun best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000).

## Dossier

**Signature system:** every 90 seconds the tide cycles from ebb to flood. Low
tide reveals the drowned causeway; high tide makes the skiff the safe route.
The HUD always shows the tide state, coast clock, shell count, and landmark
progress, so the current goal and route are readable at a glance.

- **World:** one 2,400 × 1,700 canvas island with animated water, a tide
  channel, copper-trail roads, hundreds of procedural decorations (tree
  clusters, shoreline stones, grass, flowers), and a live chart minimap with
  a north marker and a dotted route to the next unvisited light.
- **Objectives:** wake 7 named landmarks in staged order — Oldlight
  Lighthouse, The Sunken Bell, Mossmarket, Driftwood Shrine, Saltwind Mill,
  Glasspool Garden, The Far Beacon. The quest panel names the current stage
  and next beacon, tracks `0/7` through `7/7` with a progress meter, and a
  field journal logs every discovery; lighting the seventh opens a
  coast-restored ending card, after which the world stays open to explore.
- **People:** 3 named NPCs (Mara the Cartographer, Old Fen, Pip of
  Mossmarket) with idle animation and dialogue tied to the trail, bell, and
  moon shells.
- **Travel:** WASD/arrows walk at 175 world units/second, SHIFT runs at 270;
  the skiff launches at the dock post and travels 1.3× faster with a foam
  wake. A touch joystick provides analog movement on touch screens.
- **Fishing:** at the dock, E casts a line; press E again inside the bite
  window (about 1.45–2.2 s after the cast) to land one of 3 fish —
  silverfin, redtail, or moon carp.
- **Collection:** 24 moon shells with a sparkle glint are distributed across
  the world; each pickup pulses the persistent shell counter and is
  announced in the journal.
- **Atmosphere:** a 90-second day-to-night tint with pulsing lantern halos
  and a rotating beam at Oldlight Lighthouse, an 80-second weather cycle
  (drifting cloud banks and brief showers), a bird flock with drifting
  shadows, footstep dust, and quiet WebAudio event tones that start only
  after the player begins.
- **Onboarding and save:** a first-start guide explains controls and the
  tide, reopenable any time from the help button or Escape (the world
  pauses while it is open); progress autosaves to `localStorage`, and the
  opening card reports any restored light/shell totals.
- **Offline contract:** `game/index.html` is a single self-contained file
  (~34 KB), uses no external requests, and includes a `[hidden]` CSS
  safeguard for judge overlays. Verified by `tests/static-verify.mjs` and a
  Playwright playtest (`tests/playtest.mjs`) that walks to the lighthouse
  (1/7), fishes at the dock, collects a shell, and writes the four
  screenshots in `screenshots/` with zero page errors or external requests.

Run `node main.ts` with Node 22. Set `MAKEFUN_OUTPUT_DIR=out` to build into a
local directory instead of `/output`.
