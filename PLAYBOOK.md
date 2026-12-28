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

## Style (channel owner's request)
- Keep topics varied: different games, eras and formats (myths, records, secrets, how things work, history).
- Keep a little of the notebook doodle look in every episode: one or two `'paper'` scenes, usually the hook or the ending, or doodle accents such as the stick figure, wobbly boxes and marker lettering. The rest can be colourful.
- Helpers are in `tools/doodle.js`: `MT`, `ln`, `box`, `circ`, `guy`. On dark backgrounds pass a light colour, e.g. `guy(x,y,s,q,sad,"#fff")`.

## Voice (channel owner wants more emotion)
- Set `"voice": "am_fenrir"` in `script.json`. It had a wider pitch range than the first voice (13.4 against 11.7 semitones).
- Write lines to be performed: short exclamations, questions, and a pause (`...`) before a reveal.
- Vary the pace with per-line `speed` (about 1.0 for suspense, 1.2 for excitement) and `pause` in seconds.

## Episode log
| No. | Topic | Facts used |
| --- | --- | --- |
| 001 | Game features that began as mistakes | Space Invaders speed-up, Street Fighter 2 combos, GTA police, Minecraft Creeper |
| 001b | Doodle remake of 001 | Same as 001 |
