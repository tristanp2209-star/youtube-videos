# How to make an episode

1. `tools/setup.sh`, then create `episodes/NNN-slug/` with `script.json` and `scene.js` (copy the shape of 001).
2. `script.json`: `lines` of `{id, say, caption?}`. Consecutive lines with one `id` form a scene. Optional `sfx` of `{kind: hit|rise, line, at}`.
3. `scene.js`: `LABEL`, `BG` (two colours per scene id), `sc(id,u,t)` and optional `shake`. Draw everything as original art. Keep art between y=230 and y=1320; captions sit at y=1450.
4. `tools/build.sh NNN-slug preview`, look at the contact sheet, fix overlaps and cut-off text. Then `tools/build.sh NNN-slug`.

## Every episode must have
- A new topic (see the log below), with new visuals and a different structure from the last one.
- 25 to 45 seconds; a hook scoring at least 70; the hook's question answered near the end; one question to viewers.
- Every fact confirmed in at least two independent sources. Drop what cannot be confirmed.
- Nothing unsuitable for a general audience, no claims about private people, no copied footage, music or art.

## Episode log
| No. | Topic | Facts used |
| --- | --- | --- |
| 001 | Game features that began as mistakes | Space Invaders speed-up, Street Fighter 2 combos, GTA police, Minecraft Creeper |
