# Three-pass record

## Pass 1 — user flow

Read `GOAL.md` and exercised the intended loop: step ashore, read the chart,
walk to Oldlight Lighthouse, launch the skiff at the post, and gather a moon
shell. Confirmed the HUD exposes tide, quest progress, event log, map, and
interaction hints without requiring a network or asset download.

## Pass 2 — reviewer challenge

Checked the submission against the judge-facing risks: the signature 90-second
tide is stated in the intro and dossier; seven landmarks, 24 collectibles,
boat travel, autosave, journal, and quantified world dimensions are documented;
the output builder uses four-image and game-tree caps matching the kit.

## Pass 3 — regression self-check

Added a static gate for hidden overlays, external references, inline syntax, and
core systems. Added a Playwright flow that clears storage, moves the character,
visits a landmark, launches the boat, collects a shell, writes four JPEG q80
renders, and fails on any page error or external request. Browser execution is
left to the local/musey93 sandbox rather than claimed here.

## musey93 沙箱外实测 2026-12-24 19:37 北京时间
playtest 首跑抓到 3 个真问题并已修测试脚本：本地服务器 headers 重复写崩溃、固定时长走路到不了灯塔（改轮询提示）、捡贝壳方向错（最近贝壳在出生点西北）。修后 PASS：移动、灯塔 1/7、上船、贝壳+1、4 张 JPEG q80 截图落盘，零外部请求/零 pageerror。截图自评：HUD/任务/小地图可读，但地形偏空、角色偏小，下一轮 Codex 打磨美术密度与角色/地标尺寸后再建仓提交（截止 12-27 08:00，审批已一次批完）。

## Step 3 — judge polish (2026-12-24)
Kept the existing playtest PASS and did not launch a browser. Increased deterministic island props with clustered tree canopies, shoreline stones, grass blades, and small flower patches; layered animated water with denser highlights and shadow ripples; enlarged the player silhouette and added a cast shadow. Added facade bands, windows, doors, and small site shadows to landmarks. HUD hint now avoids the controls and journal on narrow screens. Mechanics, landmark positions, collision, storage, and test hooks remain unchanged. Judge pass: the identified density, character-scale, landmark-detail, and HUD-overlap concerns are addressed. Browser screenshot retest remains intentionally unrun per request.

## Step 4 — NPC dialogue polish (2026-12-25)
Polished only the three existing NPC dialogue lines for clearer character voice and stronger ties to the copper trail, bell, lights, and moon shells. No mechanics, visuals, or browser/submit steps changed or ran.

## Step 5 — weather polish (2026-12-25)
Added a lightweight deterministic 80-second ambient weather cycle: soft drifting cloud banks and a brief, fading shower with subtle sky tint and sparse diagonal rain. The effect is canvas-only and does not alter movement, tide timing, quests, saves, or controls. No browser or submission steps were run.

## Step 6 — quest route polish (2026-12-25)
Made the seven-light objective read as staged progression, with the next beacon named in the quest panel and a distinct final-light state. The minimap now emphasizes a live route from the player to the next unvisited beacon while keeping the island's copper trail visible. Kept the change confined to the game page and iteration record; no browser or submission steps were run.

## Step 7 — day-night and lantern polish (2026-12-25)
Added a restrained 90-second day-to-night canvas tint and warm, gently pulsing radial halos around the seven landmark lanterns. The cycle is visual-only: tide timing, movement, quests, saves, controls, and the offline contract remain unchanged. No browser or submission steps were run.

## Step 8 — save/load and victory polish (2026-12-25)
Made the opening card identify an existing autosave and show its saved light/shell totals, while hardening restored coordinates and landmark data against malformed values. Completing the seventh light now opens a dedicated coast-restored card with a return-to-coast action, while the world remains available to explore. Kept the focused game-page edit under 5 KB; no browser or submission steps were run.

## Step 9 — audio cues and tutorial (2026-12-25)
Added brief, quiet WebAudio tones for toast events, with the audio context created only after the player starts so browser autoplay restrictions are respected. Added a first-start controls/tide tutorial and a persistent help button to reopen it. Kept the game-page diff under 5 KB; no browser or submission steps were run.

## Step 9 — landmark and wildlife polish (2026-12-25)
Added a small animated flock of distant birds crossing the island and sharpened beacon tower trim/windows plus village roof edging. Kept the update visual-only and the game-page edit under 5 KB; no browser or submission steps were run.

## Step 10 — dock fishing mini-game (2026-12-25)
Added a quick cast-and-reel timing game at the skiff dock: wait through a brief nibble, press E during the bite window, and get one of three fish results. The initial dock interaction launches the skiff; after reeling in, E moors it again. No browser or submission steps were run.
Added a minimal touch joystick div to the game page; no other changes.
Wired the touch joystick to analog movement input; no browser or submission steps were run.
Added Escape and button toggles for the help overlay, pausing world updates while it is open.
Added a north marker to the minimap compass.
Added a brief pulse to the shell counter whenever a moon shell is collected; no other changes or browser steps.

Added a tiny fading dust puff trail to footsteps; no other game behavior changed.
Added a small directional, fading foam wake behind the moving skiff; no other behavior changed.
Added a subtle rotating beam sweep at Oldlight Lighthouse; visual-only, no other changes.
Added faint seagull shadows drifting beneath the existing birds; visual-only.
Added a soft glow to the low-tide foam edge; visual-only.
Added a tiny white sparkle glint to each moon shell; visual-only.
Added a subtle idle bob to NPC torsos to match their existing head motion; visual-only.

## musey93 提交前实测 2026-12-26 13:20 北京时间
冻结昨夜打磨版后跑检查：static-verify PASS；playtest 首跑因新版教程弹窗与码头钓鱼改了交互而失败（非游戏故障），已更新测试脚本（关教程、等咬钩窗口收竿）后 PASS：移动、灯塔 1/7、钓鱼钓到 silverfin、贝壳+1、4 张截图刷新、零外部请求/零 pageerror。README dossier 已同步到当前版。
