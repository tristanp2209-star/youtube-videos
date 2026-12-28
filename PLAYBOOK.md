# How to make an episode

1. `tools/setup.sh`, then create `episodes/NNN-slug/` with `script.json` and `scene.js` (copy the shape of 001).
2. `script.json`: `lines` of `{id, say, caption?}`. Consecutive lines with one `id` form a scene. Optional `sfx` of `{kind: hit|rise, line, at}`.
3. `scene.js`: `LABEL`, `BG` (two colours per scene id), `sc(id,u,t)` and optional `shake`. Draw everything as original art. Keep art between y=230 and y=1320; captions sit at y=1450.
4. `tools/build.sh NNN-slug preview`, look at the contact sheet, fix overlaps and cut-off text. Then `tools/build.sh NNN-slug`.

## Every episode must have
- A new topic (see the log below), with new visuals and a different structure from the last one.
- 25 to 45 seconds; a strong hook; the hook's question answered near the end; one question to viewers.
- Every fact confirmed in at least two independent sources. Drop what cannot be confirmed.
- Nothing unsuitable for a general audience, no claims about private people, no copied footage, music or art.

## Style (channel owner's request)
- Every scene is notebook doodle style: `'paper'` backgrounds, marker lettering, wobbly outlines and colour washes. Use `episodes/001b-game-accidents-doodle/scene.js` as the model and copy its helpers (`wash`, `blk`, `burst`, `tag`, `fighter`, `dcar`). Shared helpers are in `tools/doodle.js`.
- Draw new things each time. Do not reuse a whole scene from an earlier episode.
- Keep topics varied: different games, eras and formats (myths, records, secrets, how things work, history).

## Making it grab people
- List at least five topic ideas, checking what gaming viewers are talking about now. Pick the one with a famous game, a surprise in one sentence, and a picture that is funny as a doodle.
- Motion and a readable claim in the first second. No greeting or introduction.
- Open a question in the hook and hold the best answer for last. Something new on screen at least every three seconds.
- Hook score 72 or more (STRONG) where possible, never below 70. Title under 40 characters with a number or a famous name, and true.
- Never exaggerate a fact or mislead to get clicks. Do not promise the owner that a video will go viral.
- From the second week, check the channel's Metricool analytics and lean towards what performed best.

## Voice (channel owner wants more emotion)
- Set `"voice": "am_fenrir"` in `script.json`. It had a wider pitch range than the first voice (13.4 against 11.7 semitones).
- Write lines to be performed: short exclamations, questions, and a pause (`...`) before a reveal.
- Vary the pace with per-line `speed` (about 1.0 for suspense, 1.2 for excitement) and `pause` in seconds.

## Episode log
| No. | Topic | Facts used |
| --- | --- | --- |
| 001 | Game features that began as mistakes | Space Invaders speed-up, Street Fighter 2 combos, GTA police, Minecraft Creeper |
| 001b | Doodle remake of 001 | Same as 001 |
| 002 | How Pac-Man's four ghosts hunt | Red targets you, pink aims 4 tiles ahead, blue uses red's position, orange retreats to his corner within about 8 tiles |

## Editing the owner's own clips
- `tools/setup-listen.sh` once, then `.cache/venv/bin/python tools/listen.py <clip> <output folder>` writes `words.json` (each word with start and end), `transcript.txt` and `captions.srt`. English only, runs on this machine, sends the audio nowhere.
- Keep raw clips and transcripts out of this public repository. Commit only a finished video the owner has approved.
- It misses quiet or shouted words and mixes up game names. Ask the owner to check captions. Friends' voices are transcribed too, without saying who is speaking.
