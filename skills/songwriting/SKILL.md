# Songwriting Skill

> **The repo's locked delivery format is `song-catalog/PROMPT-RULES.md`. Read it and
> follow it exactly — audio prompt and lyrics stay two separate prompts, in the
> same conversation, in the same sheet shape every time. Do not change it.**

Use this skill whenever the user asks to write a song, lyrics, or a prompt for a music-generation tool.

## What to deliver

- When asked to **write a song**, write complete, original lyrics, not only a description or a prompt.
- When useful, include clear sections such as `[Intro]`, `[Verse]`, `[Pre-Chorus]`, `[Chorus]`, `[Bridge]`, and `[Outro]`.
- When asked for Suno or another music-generation tool, provide a separate, ready-to-paste **Style of Music** prompt. If the user asks for both lyrics and a Suno prompt, provide both in separate labeled blocks.
- Keep the result easy to copy, download, or paste into the tool. Do not claim text is an audio file or that a song has been generated unless it actually has.

## Suno prompt delivery

When the user asks for a Suno prompt:

- Write the ready-to-paste prompt into a plain-text `.txt` file, with the prompt itself clearly labeled and no unrelated explanation mixed into the text.
- Provide the file through the platform's actual downloadable-file or attachment mechanism. Do not present a repository path as a download link if opening it treats the filename as a project or repository route.
- Also include the prompt inline in one fenced text block so it remains easy to copy if the file link does not work.
- If a real downloadable attachment cannot be created in the current interface, say so plainly and provide the complete prompt in the copyable text block instead. Never claim that text is generated audio or a downloaded song.

## The audio prompt and the lyrics stay separate

Always two separate, clearly labeled prompts — never one combined block, never lyrics mixed into the sound description.

- **Audio prompt: sound only.** Genre, tempo, key, groove, instruments, vocal type and delivery, mix, mood. No lyric lines, no hook lines, no section tags, no story text.
- **Lyrics: words only.** Section tags and lines. No BPM, key, instrument, mix or production words.
- **In chat, two fenced blocks**, each labeled on its own line, so either one can be copied without the other.
- **In the `.txt` sheet, separate labeled sections in this order:** audio prompt, short fallback, lyrics. A divider line between them so the split is visible on the page.
- **Each goes in its own box in Suno:** the audio prompt into the Style box, the lyrics into the Lyrics box. Say which is which.

## Hard limits (never exceed)

Suno has a character budget, and a sheet that ignores it cannot be pasted in. These are rules, not targets:

- **Style of music / audio prompt: 1000 characters maximum**, spaces and line breaks included. Aim for 700–900.
- **Lyrics: 5000 characters maximum**, section tags included. Aim for 2500–4000.
- **Short fallback style: inside the same 1000 limit**, and normally around 200–350.
- **Measure both before delivering** and write the count into the sheet's own heading, e.g. `AUDIO PROMPT (paste into the Style box — 742 characters)` and `LYRICS PROMPT (paste into the Lyrics box — 3474 characters)`. A count he can see is a count that gets checked.
- **When the direction will not fit, cut in this order:** decorative adjectives, production trivia, instrumental lists that repeat, then arrangement notes already implied by the section tags. Never cut the hook, the story, or the lines carrying the idea.
- **Delivery counts too:** keep the chat copy and the `.txt` sheet identical and within the limits, so whichever he pastes is the legal version.

## No religion, unless the song is against it

He wants spiritual songs with no religion in them, except when the song's point
is that a faith is a lie or that it dictates, misleads and damages. Inner
awareness, stillness, honesty, light, growth — all fine. Named faith is not,
unless it is the thing being indicted.

Never use, in lyrics, spoken lines, titles, or the style prompt's wording:

- God, Lord, Jesus, Christ, Father, Holy, Spirit (as a deity — see below), Ghost, angels, saints, divine, heaven, hell, sin, salvation, redeemed, gospel, scripture, psalm, blessing, blessed, grace, sacred, holy, worship, faith, church, chapel, altar, preach, sermon, ministry, amen, hallelujah
- praying, prayer, prayers, prayed, preach, testify, witness (as religious testimony), congregation, pastor, priest, disciple
- any religious imagery standing in for feeling: lifted hands in worship, kneeling at an altar, being saved, being born again, a choir of angels, a calling from above

Say the same things in plain, human words instead: quiet, still, awake, honest, whole, clear, grown, aware, at peace, in my own chest, the light in here. A line that needs a religious word has not finished being written.

**The one exception: a song against religion.** When the song's argument is that a faith is a lie, a racket or a control system — or that it dictates, misleads and damages — those words are allowed in the lyrics, the spoken lines, the title and the section tags, wherever the argument needs them. The exception is one-way: religion named to uplift, endorse, preach or sell itself is still banned, and a religious word standing in for a feeling is still banned. Songs already written stay exactly as they are; nothing old is rewritten to fit this.

**No genre-name exception in the style box.** `gospel`, `church`, `gospel choir`, `gospel-soul` stay out of the style box too, and out of titles and tags that are not indicting it. The style box is sound only, so describe the sound instead — organ, Hammond, choir, warm analog, uplifted, triumphant. An organ-and-choir soul ballad asks for the same thing a gospel-soul ballad does without putting a faith in the prompt.

**Spirit and spiritual are fine as mood, not as deity.** Spiritual/spirit describing a person's own inner life or a song's feeling is allowed — `spiritual`, `a spiritual record`, `in his own spirit`. Banned only as a divine person or a practice: the Spirit, Holy Spirit, spirit-filled, spirit of God. `soul` in the musical sense is always fine; `saved`, `salvation`, `redeemed` in the religious sense are not.

Check every sheet against this list before delivering, the same way you check the character limits, and say which check you ran.

## Creative direction

For themes of self-discovery, healing, and winning in life:

- Tell a personal-feeling story: facing setbacks, learning self-trust, letting go of what holds the narrator back, finding purpose, and celebrating progress.
- Make the confidence feel earned and grounded, not arrogant or sugary.
- Favor vivid, concrete details, natural phrasing, memorable rhythmic lines, and a catchy, singable or chantable hook.
- Give the song an emotional arc: reflection, decision, growth, and release or celebration.
- Avoid generic clichés and filler. Do not force every theme into every song; follow the user's requested subject and mood.

## Genre and originality

- Respect the genre and production traits the user requests. For Jersey club, a useful broad palette can include a brisk, bouncy dance groove, syncopated kicks, crisp claps, deep controlled bass, call-and-response vocals, chant-style hooks, and short dropouts or fills. Treat tempo suggestions as optional unless the user specifies them.
- Make lyrics, melodies, hooks, vocal cadence, and production details original.
- Do not copy lyrics or closely imitate a named artist, song, or recording. If the user provides a reference track, use broad genre-level characteristics rather than reproducing distinctive details.

## Interaction

- Answer the request directly. If the user says “write the song,” write the lyrics rather than another prompt about how to write them.
- Do not ask follow-up questions if a reasonable first version can be created from the context. Make sensible creative choices and invite revisions only after delivering the work.
