# The Tidelands

![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg) ![rank](https://make.fun/badge/best-open-world-game-20261224-0000/princelife94/tide-open-world/rank.svg) ![reward](https://make.fun/badge/best-open-world-game-20261224-0000/princelife94/tide-open-world/reward.svg)

Entry for [make.fun best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000).

## Dossier

**Signature system:** every 90 seconds the tide cycles from ebb to flood. Low
tide reveals the drowned causeway; high tide makes the skiff the safe route.

- **World:** one 2,400 × 1,700 canvas island with animated water, tide channel,
  roads, 560 procedural decorations, meadow flowers, shoreline, and a live
  240 × 240 chart.
- **Objectives:** visit 7 named landmarks; the HUD tracks `0/7` through `7/7`,
  with a progress meter, quest copy, event log, and nearest-interaction hint.
- **Travel:** WASD/arrows walk at 175 world units/second, SHIFT runs at 270;
  the skiff toggles at the 1 launch post and travels 1.3× faster.
- **Collection:** 24 moon shells are distributed across the world; each pickup
  increments the persistent shell counter and is announced in the event log.
- **Presentation:** day clock, tide state, 7 landmark names, route map,
  animated lanterns, boat wake, journal, autosave, and a full-screen intro.
- **Offline contract:** `game/index.html` is self-contained, uses no external
  requests, and includes a `[hidden]` CSS safeguard for judge overlays.

Run `node main.ts` with Node 22. Set `MAKEFUN_OUTPUT_DIR=out` to build into a
local directory instead of `/output`.
