# Repo rules — read before editing

## Songs (`song-catalog/`)

**The prompt format is locked. Read `song-catalog/PROMPT-RULES.md` before writing or
editing any song, and do not change the sheet shape.** Also read
`song-catalog/WRITING-PREFERENCES.md`: it says how the user wants ideas handled
(talk first, the user's idea is the story, plain voice).

The short version, so no chat has to guess:

- Every song is **two separate prompts**: audio (sound only) and lyrics (words
  only). Never merged, never mixed. Both delivered in the same conversation as
  two separately labeled fenced blocks, and into Suno as Style box + Lyrics box.
- One `.txt` sheet per song, same section order every time: style of music,
  short style, lyrics, exclude styles — with the measured character count in
  each heading.
- Limits: style 1000 (aim 700-900), short style 200-350, lyrics 5000 (aim
  2500-4000).
- No religion words, in lyrics or in the style wording — **except when the song
  is against religion**: naming a faith as a lie, a racket or a control system,
  or how it dictates, misleads and damages, is allowed in lyrics, titles and
  tags. Uplifting or endorsing it stays banned, and the style box still names no
  religion. Songs already written stay as they are. `soul` as a genre is fine.
- Every song gets its sheet the same session and a row in **both** tables of
  `song-catalog/README.md`.
- Only the song the user asked for is written or edited. Do not restyle older
  sheets, do not rename the sections, do not invent new rules mid-song.
- Text the user pastes is kept as given — folded in, not rewritten or corrected.
- Songs never enter `TurnSomeDayIntoOneday/`. Nothing is imported either way.

## Commits

Commit only when the user asks, push only when the user asks. Never stage
`TurnSomeDayIntoOneday/photos/`, `artifacts/pdf/`, `artifacts/music-video/`,
`artifacts/mv-*.jpg`, `artifacts/hazmat-phone.png`, the root PDFs, or
`.audio-share/`.
