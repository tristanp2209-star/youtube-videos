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

## Current style: SCP stories told by a Foundation worker (channel owner's request, 28 Dec 2026)
New episodes use this style. The two sections after it are earlier styles, kept for reference.
- Each episode explains one SCP anomaly through one recurring worker, who narrates in the first person ("My job tonight: guard this door"). Mix shots through his eyes (hands, flashlight, clipboard) with shots of him reacting. He is a nervous, dry-humoured night-shift containment worker: grey uniform, orange safety vest, cap, ID badge. Same look and voice every time.
- Use the 3D block engine (`tools/town.mjs`, model `episodes/003-town-levels/scene.mjs`) with darker sets: concrete corridors, containment doors, warning signs, flashlight. Keep pictures readable on a phone.
- Shape: his task and one strange rule in the first three seconds; what the anomaly does; the moment something goes wrong; an ending that lands. Finish with one question.
- Explain it so someone who has never heard of SCP can follow (the owner asked for this): one line on what the Foundation is, the number and nickname, what its class means in plain words, what it looks like, what it does, what was tried, and how it is contained. 70 to 100 seconds. Plain words, one idea per sentence.
- SCP-682 is reusable: `mkLiz()` and `lz()` in `tools/lizard.mjs`. Start new episodes from `tools/scp.mjs` (worker, lights, corridor, file page, shot runner) and copy the shape of `episodes/005-scp-096/scene.mjs`.
- Dark scenes must still be readable on a phone: check the contact sheet for faces and key objects that are too dim.
- Stay true to the article: number, name, abilities and rules must match it. Confirm them in the article itself where reachable, otherwise in two independent sources. The worker and his shift are our own fiction; do not present them as part of the article.
- Suspense, not gore. No suicide, self-harm, abuse, torture or sexual themes; skip articles built on them. General audience, never aimed at children.

### Licence (must be followed in every SCP episode)
- SCP Wiki text is CC BY-SA 3.0. Credit it in the YouTube description AND the Instagram caption: `Based on "SCP-NNN" by AUTHOR, from the SCP Wiki: https://scpwiki.com/scp-nnn (CC BY-SA 3.0). Content relating to the SCP Foundation is licensed under Creative Commons Sharealike 3.0 and all concepts originate from https://scpwiki.com and its authors. This video, being derived from this content, is hereby also released under Creative Commons Sharealike 3.0.` The article and its author are readable at https://scp-wiki.wikidot.com/scp-nnn (see "Licensing / Citation" at the foot). If the author cannot be confirmed, choose another SCP.
- The wiki's licensing guide allows monetised videos on these terms (read 28 Dec 2026).
- Because of ShareAlike, the finished video and its script are CC BY-SA 3.0 too, so others may reuse them. Put the same credit in `script.json` as `"credit"`.
- Draw every anomaly from its description. Do not copy photos, fan art, music or other channels' designs. Do not use the original SCP-173 statue design: it has separate restrictions.
- "SCP Explained" is an existing large channel. Do not use its name, logo, characters or thumbnail style, and do not claim to be official.

## Earlier style: "In this town" 3D stories
- Model: `episodes/003-town-levels/` (`script.json` with `"music": "town"`, and `scene.mjs`). Engine: `tools/town.mjs` (`person`, `put` poses, faces, `house`, `tree`, `mood` lights, `cam`). `tools/build.sh` works the same; the full build takes several minutes, so run it in the background.
- Story: one impossible rule said as normal ("In this town, ..."), shown on a character at once. The hero is the exception. Show the rule in daily life, one person who benefits, a discovery, then an ending that flips the start. Plant the ending early. Finish with a question that fits the rule. 40 to 70 seconds.
- Write an original rule and story every time. Check with WebSearch that it is not a copy of a known video. The trend is flooded, so the story matters most. These are made-up stories, so the two-sources rule applies only to real facts.
- Recurring hero: messy brown hair, green hoodie with a yellow lightning bolt, orange headphones. Rex (purple jacket, gold crown) can return as the rival. Give new side characters their own look. Never copy another creator's or a game's characters, logos or sounds, or use "Roblox" to suggest an official video.
- Three or four places, revisited. A new shot about every two seconds, camera always moving slowly, clear face in the first second. Keep faces above the captions and signs inside the frame, and do not show the twist early.
- The hook scorer is built for how-to videos and marks this trend's opening low. For these stories, judge the hook by the rule being clear in one sentence and visible with the sound off.
- Nothing cruel, gory or frightening, since younger viewers will see it. Do not target it at children: general audience.

## Earlier style: notebook doodle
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

## Posting time
- 9:30 AM America/Chicago every day, YouTube and Instagram (owner's request, 28 Dec 2026).
- Metricool Free refused a YouTube post on 31 Dec 2026: "can temporarily publish 4 YouTube videos a month". Check every YouTube post's status after its time; if it shows ERROR, tell the owner at once and give them the file and text to upload by hand. TTSForFree publishing also needs a paid plan.

## Voice (channel owner wants more emotion)
- The owner called the first SCP narration "a little dry and bland" and the captions' grammar poor (29 Dec 2026). So: full, natural sentences, never clipped fragments; the worker reacts, jokes and worries; and each line is acted with `pitch`, `range`, `gain`, `speed` and `pause` (see the top of `tools/voice.py`). Lively lines go up and louder, scary lines slower, lower and quieter.
- Voices: Kokoro names, or `st:5` to `st:9` for the male Supertonic voices. The owner chose `"voice": "st:5"` for the worker (29 Dec 2026): always use it for him, with `pitch` 0 and `range` 1.
- The owner likes voice `st:5` but asked for work on "what words are emphasised and when you take sentence breaks" (30 Dec 2026). So mark EVERY line in `say`: `*word*` stresses a word, `[0.5]` pauses that many seconds after the word before it. `tools/act.py` speaks each marked line six times and keeps the best take.
  - Stress one word per phrase, two at most: the new or surprising one (*eight* feet, *not* a birthday card, a *bag*). Never stress filler words, and do not repeat the stress on a word already said unless it is the joke.
  - Pauses differ by meaning: 0.1-0.15 light beat in a list, 0.3 between clauses, 0.45-0.55 after an ordinary sentence, 0.7-1.0 before or after a punchline or scare. Never the same pause three times in a row. Run on quickly where he is panicking.
  - Never write words in capitals in `say`: the voice spells them out. Read every line aloud in your head first.
  - `voice.py` prints a report per line: `heard` should be 1.0 (spelled-out names like S C P can lower it), `missed` must be empty, and for `joined` listen back with `act.hear`. Reword a line that fails.
- Captions show whole phrases with correct grammar and punctuation. Read every phrase break; where one is awkward, set it yourself with `|` in `caption`. Run `tools/setup-listen.sh` before building: `build.sh` then times each caption word from the real speech (`tools/align.py`).
- Earlier styles used `"voice": "am_fenrir"`. It had a wider pitch range than the first voice (13.4 against 11.7 semitones).
- Write lines to be performed: short exclamations, questions, and a pause (`...`) before a reveal.
- Vary the pace with per-line `speed` (about 1.0 for suspense, 1.2 for excitement) and `pause` in seconds.

## Episode log
| No. | Topic | Facts used |
| --- | --- | --- |
| 001 | Game features that began as mistakes | Space Invaders speed-up, Street Fighter 2 combos, GTA police, Minecraft Creeper |
| 001b | Doodle remake of 001 | Same as 001 |
| 002 | How Pac-Man's four ghosts hunt | Red targets you, pink aims 4 tiles ahead, blue uses red's position, orange retreats to his corner within about 8 tiles |
| 003 | In this town, everyone has a level (3D story) | Fiction: the number counts lies told. Unfinished: final render stopped by the owner, never posted |
| 004 | SCP-087 The Stairwell (first SCP story, model for the rest) | Article by Zaeyde: 13 steps then a landing, light above 75 watts does not help, child's cries about 200 m down never get closer, face with no pupils, nostrils or mouth, four explorations, two weeks of knocking, door padded. The guard and the ending are ours. Posted 29 Dec 2026 on both networks: youtube.com/shorts/6DSQCd8HEwY, instagram.com/reel/DhiywekhWLa |
| 005 | SCP-096, the Shy Guy (first episode built on `tools/scp.mjs`) | Article by Dr Dan: 2.38 m tall, 1.5 m arms, paces by one wall, reacts when its face is seen in person, on video or in a photo, 1 to 2 minutes of distress and then runs at the viewer, about 1,000 rounds did not stop it, a bag over the head did, steel cube with sensors and no cameras, artistic depictions are safe. The envelope is ours. Its face is always censored |
| 006 | SCP-426, the toaster (comedy, first with marked stress and pauses) | Article by Flah: an ordinary working toaster that everyone must describe in the first person, usually without noticing; Euclid; one man guessed "I'm probably some huge monster"; another called its screw "my screw"; after two months nearby people think they are toasters; one man took 45 days and called it a brother; it was a wedding gift and the grandfather waited a week for toast; no windows, unrelated door label, guards rotated monthly. The article's deaths are left out on purpose. The late swap, the mop closet and the ending are ours. The toaster is always "I", never "it" Posted 31 Dec 2026: Instagram https://www.instagram.com/reel/Dhnxkjzx_Jk/ ; YouTube refused by the Metricool limit |
| 007 | SCP-682, the hard-to-destroy reptile | Article by Dr Gears and Epic Phail Spy: Keter; "must be destroyed as soon as possible"; moves and speaks with its body 87% destroyed; 62% turned to crystal, which exploded, then it regrew and swore to eat the staff involved; very intelligent; hates all life; steel chamber filled with acid; staff may not speak to it; 17 breach attempts, 6 successful. Deaths left out on purpose. The sneeze, "bless you" and the name badge are ours. The worker is called Gus from this episode on Posted 1 Jan 2027: youtube.com/shorts/QWZo2nYsLf4, instagram.com/reel/DhqIXirBuPb |
| 008 | SCP-999, the tickle monster (sequel to 007) | Article by ProfSnider: Safe; orange slime, about 54 kg, feels like peanut butter; playful and dog-like; roams the facility by day; drawn to unhappy people; touching it makes you happy; smells different to each person (bacon is in the article); eats only sweets; a can of cola had it bouncing off the walls for half an hour; in a test SCP-682 stepped on it, then laughed, rolled over, shouted "No tickling!" and fell asleep smiling; when 999 was removed 682 woke laughing and escaped; 999 wants to play with it again. Deaths left out on purpose. Its face, Gus's hug and the door job are ours |

## Editing the owner's own clips
- `tools/setup-listen.sh` once, then `.cache/venv/bin/python tools/listen.py <clip> <output folder>` writes `words.json` (each word with start and end), `transcript.txt` and `captions.srt`. English only, runs on this machine, sends the audio nowhere.
- Keep raw clips and transcripts out of this public repository. Commit only a finished video the owner has approved.
- It misses quiet or shouted words and mixes up game names. Ask the owner to check captions. Friends' voices are transcribed too, without saying who is speaking.
