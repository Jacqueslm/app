# How the prompts are written — locked

These are the house rules for every song in this folder. They are not
suggestions and they are not renegotiated per song. If a new chat, a new agent or
a new idea wants a different shape, the shape does not change. Same shape every
time, same order, same separation. The only thing that changes from song to song
is the song.

## 1. Two prompts, never one

Every song is two separate prompts, always:

- **Audio prompt** — sound only. Genre, tempo, key, groove, instruments, vocal
  type and delivery, mix, mood.
- **Lyrics** — words only. Section tags and lines.

They are never merged, never mixed, never "one block for convenience".

- In the `.txt` sheet: separate labeled sections, in this order — audio prompt,
  short fallback, lyrics.
- In the chat: two separate fenced blocks in the same conversation, each labeled
  on its own line, so either one can be copied without the other. Both are
  delivered together in that one conversation — same session, same message.
- Into Suno: the audio prompt goes in the **Style** box, the lyrics go in the
  **Lyrics** box. Say which is which.

The audio prompt never contains a lyric line, a hook line, a section tag or
story text. The lyrics never contain a BPM, a key, an instrument, a mix note or
a production word.

## 2. The sheet, exactly this shape

One `.txt` file per song in `song-catalog/`, named `Title-With-Hyphens-Suno-Prompt.txt`,
with divider lines made of hyphens between every section, in this order:

```
SUNO PROMPT — ORIGINAL <LANE IN CAPS> "<TITLE>"
<one or two lines saying what the song is>
Two separate prompts: Style box, then Lyrics box.

------------------------------------------------------------------------
STYLE OF MUSIC (paste into the Style box - NNN characters)
------------------------------------------------------------------------
<700-900 characters, sound only>

------------------------------------------------------------------------
SHORT STYLE (Style box if the long one is rejected - NNN characters)
------------------------------------------------------------------------
<200-350 characters, sound only>

------------------------------------------------------------------------
LYRICS (paste into the Lyrics box - NNNN characters)
------------------------------------------------------------------------
[Intro]
...

------------------------------------------------------------------------
EXCLUDE STYLES (paste into the Exclude styles box - NNN characters)
------------------------------------------------------------------------
<what it must not turn into>

------------------------------------------------------------------------
```

No extra sections. No "notes for the producer" page. No commentary between the
blocks. The file is a paste-in sheet, not an essay.

## 3. Counts are measured and written into the headings

Every heading carries its real character count, measured on the exact text that
sits under it, and the count is refreshed after any edit. Approximate counts are
not acceptable.

Hard limits — these are ceilings, not targets:

| Section | Hard limit | Normal aim |
|---|---|---|
| Style of music | 1000 | 700-900 |
| Short style | 1000 | 200-350 |
| Lyrics | 5000 | 2500-4000 |

When the direction will not fit, cut in this order: decorative adjectives,
production trivia, repeated instrument lists, arrangement notes the section tags
already imply. Never cut the hook, the story, or the lines carrying the idea.

The chat copy and the `.txt` sheet are identical and both within limits.

## 4. Same sheet, same session

Every song gets its file the same session it is written — nothing stays
chat-only — and it is registered in **both** tables of `song-catalog/README.md`: the
"What is here" file list and the register of lanes, tempos and keys. Before
writing anything new, read the register. A lane, tempo and key may be reused;
the register records the choice.

## 5. No religion, unless the song is against it

Never in lyrics, spoken lines, titles, tags or the style wording: God, Lord,
Jesus, Christ, Father, Holy, Spirit (as a deity), Ghost, angels, saints, divine,
heaven, hell, sin, salvation, redeemed, gospel, scripture, psalm, blessing,
blessed, grace, sacred, holy, worship, faith, church, chapel, altar, preach,
sermon, ministry, amen, hallelujah, praying, prayer, prayers, prayed, testify,
witness (as testimony), congregation, pastor, priest, disciple — and no
religious imagery standing in for feeling.

Say the same things in plain human words: quiet, still, awake, honest, whole,
clear, grown, aware, at peace, in my own chest, the light in here.

`spirit` / `spiritual` is fine as mood, never as a deity. `soul` in the musical
sense is always fine.

**Exception — religion may be named to speak against it.** When the song is
making the case, the words are allowed: calling a faith a lie, a racket or a
control system, and naming how it dictates, misleads and damages — the pulpit,
the collection plate, the fear, the promise that never pays, what it leaves
behind. That goes in the lyrics, the spoken lines, the title and the section
tags, wherever it carries the argument.

It does not go in the style box. The audio prompt is sound only and carries no
story text for any subject, so the sound is described as sound and the faith is
not named there.

The exception is one-way. Religion named to uplift, endorse, preach or sell
itself is still banned, and a religious word standing in for a feeling is still
banned. Plain human words remain the default everywhere the song is not
indicting religion.

Songs already written stay exactly as they are. This exception rewrites no
existing sheet — nothing old is cut, softened or "fixed" unless the user asks
for that song by name.

Every sheet is checked against this list, and the check is reported.

## 6. Do not change what was not asked

- The shape above is fixed. Do not restyle it, do not rename the sections, do
  not "improve" an older sheet while writing a new one.
- Only the song the user asked for gets written. Older sheets are edited only
  when the user asks for that specific edit.
- When the user pastes lyrics, production notes or a whole ledger, that text is
  kept as given. It is folded into the song — it is not rewritten, trimmed,
  re-ordered or corrected.
- The title the user gives is the title. The tempo, key and mood they give are
  the tempo, key and mood. If something is genuinely ambiguous, ask in one line
  or keep their exact wording — never silently swap a word for what seems more
  likely.
- No new house rules get invented mid-song by a later conversation.

## 7. Music stays out of the app

Songs live in `song-catalog/`. The app is `TurnSomeDayIntoOneday/` and knows nothing
about this folder: nothing is imported either way, nothing is shipped inside the
app, nothing is served from it. `skills/songwriting/SKILL.md` holds the writing
craft; this file holds the delivery format. Where they overlap, this file wins
on shape.

## 8. Repo hygiene

Sheets are only committed when the user asks. Never stage `TurnSomeDayIntoOneday/photos/`,
`artifacts/pdf/`, `artifacts/music-video/`, `artifacts/mv-*.jpg`,
`artifacts/hazmat-phone.png`, the root PDFs, or `.audio-share/`.

## 9. The sheet saves lyrics only

The chat still gets both prompts, every song, exactly as always: the Style box
block and the Lyrics box block, separately labeled, in the same message. That
does not change, and rule 1 still governs how they are delivered.

What changed is the file. The saved sheet in `song-catalog/` holds the lyrics and
nothing else — no style box, no short style, no exclude box. The user auditions
their own audio and does not want it saved.

- In the chat: Style box and Lyrics box, two blocks, as in rule 1.
- In the sheet: title line, one line saying what the song is, then the lyrics
  with the real character count in the heading.
- The register row still records the lane, tempo and key, so no future song
  takes the same one.
- Older sheets keep every section they already have. Nothing is stripped unless
  the user asks for that song by name.

## 10. Read the rules first

Every request about a song starts by reading `PROMPT-RULES.md`,
`WRITING-PREFERENCES.md` and the register in `README.md`, before writing,
editing or answering. This is not optional and it is not skipped when the
request looks small.

## 11. Straight to the sound

When the user asks for an audio prompt, write it straight for the sound the
user asked for — the references, genre, instruments, tempo, key and mood they
gave. Do not offer a list of unused categories and do not wait for the user to
pick one. Read the register as rule 4 says and record the lane, tempo and key
the song or audio prompt uses. This does not change talk first for a full song:
the lyrics still wait for the user's idea.

## 12. No opinions, no fact-checking

No opinions. No fact-checks. Do not argue, correct, doubt, verify or soften
what the user says. What the user believes is what the user believes, and the
song states it as given. No exceptions.
