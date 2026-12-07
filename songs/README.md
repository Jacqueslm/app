# Songs

> **RULE: never mix music with the app.** Not a file, not a folder, not a link,
> not a build step, not a page. The app is `TurnSomeDayIntoOneday/` and it knows
> nothing about this folder; this folder knows nothing about the app except that
> it is not here. Nothing gets imported either way, and no song is ever shipped
> inside the app or served from it.
>
> **RULE: the prompt format is locked — read `songs/PROMPT-RULES.md` first.**
> Audio prompt and lyrics stay two separate prompts in the same conversation,
> every song, always. Do not change it.
>
> **RULE: the chat gets both prompts, the sheet saves lyrics only — rule 9.**
> Style box and Lyrics box are still delivered together in the chat, every
> song. The saved `.txt` holds the lyrics and nothing else.
>
> **RULE: every song gets a sheet here the same session it is written.**
> Nothing stays chat-only. Before writing anything new, read the register below
> and pick a lane, tempo and key that no existing song already owns.

Songs are not the app. The app is `TurnSomeDayIntoOneday/`, this folder is the
songs, and neither one reads the other: no page, no route and no test in the app
opens anything in here, and nothing in here imports the app. Two separate
things, kept in one repo.

Each file is a complete paste-in block for Suno, in the same shape:

- **STYLE OF MUSIC** — the long style field, with a character count so it fits
  the box.
- **SHORT STYLE** — the fallback for when the long version is rejected.
- **LYRICS** — tagged, with the structure named in brackets.
- **EXCLUDE STYLES** — what the song must not turn into.

## What is here

| File | Song |
|---|---|
| `I-Can-Change-You-Can-Change-Suno-Prompt.txt` | I Can Change, You Can Change — two tracks, one song: 6 rappers, 8 bars each, 5 singers and 8 choruses, 92 then 104 BPM |
| `I-Can-Change-One-Track-Suno-Prompt.txt` | I Can Change, You Can Change - single-generation version: same six verses and six rappers at 96 BPM, 4 full choruses and 2 half choruses, one Suno run |
| `You-Are-Not-A-Sewer-Suno-Prompt.txt` | You Are Not a Sewer - the speech as a spoken-word soul-rap record: 6 spoken verses, 3 choruses, final chorus, bridge, outro, 88 BPM |
| `Day-One-Suno-Prompt.txt` | Day One — Jersey-club rap anthem, 138 BPM, C minor |
| `Days-Are-Numbered-Suno-Prompt.txt` | Days Are Numbered |
| `Days-Are-Numbered-RnB-Trap-Suno-Prompt.txt` | Days Are Numbered — R&B/trap version, pairs with the lyrics above |
| `Jersey-Club-Suno-Prompt.txt` | Jersey club |
| `Live-It-Now-Suno-Prompt.txt` | Live It Now |
| `Past-The-Shine-Suno-Prompt.txt` | Past The Shine |
| `Ring-And-A-Crown-Suno-Prompt.txt` | Ring And A Crown — Afrobeats/R&B "Ladies' Night", 104 BPM, A major |
| `Same-Light-Suno-Prompt.txt` | Same Light |
| `Same-Light-HipHop-Suno-Prompt.txt` | Same Light — hip-hop version |
| `Cant-Look-Away-Suno-Prompt.txt` | Can't Look Away — R&B into hip-hop, 74 BPM, B-flat minor: female lead and wide soul choir, melodic rap with one double-time break, spoken bridge |
| `Two-Step-Suno-Prompt.txt` | Two Step |
| `Stop-It-Suno-Prompt.txt` | Stop It — hardcore Down South protest rap, stop/they-killing-us chant, 76 BPM, F minor |
| `Informed-Consent-Suno-Prompt.txt` | Informed Consent — HBCU marching-band hearing rap, extended cut with a vaccine-injury compensation round and a maternal-mortality verse, 94 BPM, G minor |
| `Just-Me-and-You-Suno-Prompt.txt` | Just Me and You — slow hip-hop love song, husband-and-wife push-and-pull, 72 BPM, D minor |
| `Homicide-on-a-Plate-Suno-Prompt.txt` | Homicide on a Plate — industrial boom-bap/horrorcore protest rap, food-industry indictment, 96 BPM, E-flat minor |
| `Revolt-Of-The-Guards-Suno-Prompt.txt` | Revolt of the Guards — hardcore hip-hop duet on the Howard Zinn deep dive, raspy male growl and commanding female lead trading bars, "bottom up" crowd chant, 86 BPM, C-sharp minor |
| `Mass-Overdose-Suno-Prompt.txt` | Mass Overdose — cinematic conscious hip-hop, awakening chant, 80 BPM, F-sharp minor |
| `Misery-Suno-Prompt.txt` | Misery — R&B soul trap with Afrobeats elements, addiction loop, 100 BPM, G minor |
| `Walking-Dead-Suno-Prompt.txt` | Walking Dead — multi-region hardcore rap, mental-exorcism spoken word, 140 BPM, D minor |
| `Winner-in-Life-Suno-Prompt.txt` | Winner in Life — triumphant trading anthem with 7x "I am winner" chants and ad-libs, fast verses and half-time chorus, 88 BPM, B minor |
| `God-Queen-Suno-Prompt.txt` | God Queen — seductive, synthesizer-free, all-female Black-woman rebirth anthem, spoken-word verses, four-cycle female chant chorus, 91 BPM, C-sharp minor |
| `God-Queen-HipHop-Suno-Prompt.txt` | God Queen (hip-hop) — whispered, tongue-twisting male/female duet: the Queen drops the lowdown on the lies society runs on, female rapper on the verses and the male rapping the chorus, no singing, 97 BPM, A-flat major |
| `Im-Here-To-Make-You-Remember-Suno-Prompt.txt` | I'm Here to Make You Remember — Southern country-soul memory ballad, 84 BPM, E minor |
| `Free-Your-Mind-Suno-Prompt.txt` | Free Your Mind — slow late-'60s soul-funk, direct named-belief seduction, 69 BPM, A-flat minor |
| `Rise-Black-Women-Suno-Prompt.txt` | Rise Black Women — militant all-female soul march, universal sisterhood, concealed-history truth-telling, 98 BPM, F minor |
| `Our-Vows-Suno-Prompt.txt` | Our Vows — R&B soul trap piano ballet wedding duet for Jessica and Kourtney, two love letters, soulful male/female harmony, 68 BPM, E-flat major |
| `Revolt-Of-The-Guards-Down-South-Suno-Prompt.txt` | Revolt of the Guards (Down South) — Down South hardcore hip-hop duet, Zinn's *A People's History* from the basement ledgers up, raspy male growl and commanding female alto, 79 BPM, E-flat minor; pairs with the 86 BPM boom-bap version |
| `I-Aint-Buying-It-Suno-Prompt.txt` | I Ain't Buying It — very fast club hip-hop hook with the whole ledger (all five verses and the "I know the truth" chorus) chanted underneath as parenthetical background, 168 BPM, G major |
| `Dad-Suno-Prompt.txt` | Dad — hardcore sentimental hip-hop for James Lee Malone: a son at four years old, a gunshot, a mother lost without her husband, a sister who was four months old, and the promise to be the man his father never got to raise; chorus four times, 90 BPM, A-flat minor |
| `Paid-In-Applauds-Suno-Prompt.txt` | Paid in Applause — cinematic trap-horror confession: an artist itemizes the deal, the brother he buried, the van, the locked door, the money and the silence, 8 verses of 16 bars and 8 choruses, 87 BPM, B-flat minor |
| `Revelation-Of-The-Mind-Suno-Prompt.txt` | Revelation of the Mind — raw boom-bap battle rap: the written verse and chorus kept word for word, chorus twice, 95 BPM, E minor |
| `Unite-Suno-Prompt.txt` | Unite — fast late-'90s-style club-rap unity anthem: the ooh runs and the shouted chant kept as the vocal bed, four verses on the same block and the same bill, 93 BPM, F-sharp major |
| `Slow-Grind-99-Suno-Prompt.txt` | Slow Grind '99 — slow-burn trap slow jam for freaky slow dancing with '90s appeal: breathy male tenor over a half-time 808, whispered ad-libs, a soft female answer and a half-rapped bridge, 71 BPM, G-sharp minor |
| `What-I-Came-To-Prove-Suno-Prompt.txt` | What I Came to Prove — fast Jersey-club party rap with drill 808s: whole hood in the building, a man and a woman trading chant-hook bars over the kick with a hands-up break and no sung melody, 141 BPM, F major |
| `Dig-Suno-Prompt.txt` | Dig — slow hypnotic self-discovery rap: focus, discipline and the trauma dug through instead of around, the "diggy diggy" chant kept as the hook, 64 BPM, G-flat major |
| `Da-Dope-Man-Suno-Prompt.txt` | Da Dope Man — warm mid-tempo soul-rap block-party economics: the same corner and the same voice flipped from product to free school, clinic, groceries, keys, lights and interest-free loans with a year of forgiveness, no drugs, no pimping, no debt, no color line, crowd chant hook, 85 BPM, E major |
| `Smile-Suno-Prompt.txt` | Smile — slow soul-trap unmasking: the people who smile in your face and steal, cheat and lie behind your back, and the ones who post self-love and tear themselves down behind a closed door, the "move your mask" hook kept as given, 66 BPM, C major |
| `Glide-Suno-Prompt.txt` | Glide — 1990s R&B club bounce meets experimental trap-soul, fusing hip-hop, Brazilian baile funk, UK drill, New York drill, Jersey club and Chicago house: eight 4-bar verses between the chant hook, 130 BPM, B major |
| `Fuckn-The-Police-Suno-Prompt.txt` | Fuckn the Police — New York drill protest record: the hallway at nine, the stop in the mirror, the report that says something else, the court date in the morning, shouted chant hook, 143 BPM, F-sharp minor |
| `The-Room-Upstairs-Suno-Prompt.txt` | The Room Upstairs — piano-led boom-bap duet: the public holiday is the decoy while the real ceremony is held upstairs for the few; male verse, female verse, traded duet, sub-bass dropping on beat four of every bar, 83 BPM, F minor |
| `The-Room-Upstairs-Named-Days-Suno-Prompt.txt` | The Room Upstairs (Named Days) — alternate lyric naming Christmas, Easter, Valentine's, the Fourth of July and Halloween outright; same piano-led boom-bap duet, 83 BPM, F minor |
| `Nobody-Owns-the-Block-Suno-Prompt.txt` | Nobody Owns the Block — hardcore soul-funk hip-hop dedication for St. Louis victims of Crips/Bloods color violence: 1970s wah-funk guitar, clavinet, horns and a live boom-bap break under male rap verses and a female soul lead, 91 BPM, D minor |
| `I-Wish-I-Was-a-Kid-Again-Suno-Prompt.txt` | I Wish I Was a Kid Again — fast Miami bass/electro-funk club rap with a Hammond B3 and stacked-choir lift: a boy at four when his dad is killed and at twelve when his mom is, the social security check everybody wanted, hunger, TV-cord beatings, molestation, no counseling, and the school yard that called him ugly; the "I got to work this shit out" chant with the choir answering "work it out", a closing verse on the screen, the plate, the bottle, the smiling thieves and the blue lights, 128 BPM, A minor verses lifting to C major |
| `Ugly-Suno-Prompt.txt` | Ugly — dreamy atmospheric trap: the mouths that grade everybody's body, walk, cane or chair, color, people, school, shoes, food, music and hair, the same mouth turned on itself behind a closed door, and the call to put the ruler down and love the whole thing; melodic half-sung male lead, whispered doubles, airy female answer, 118 BPM, D-flat major with the second verse in B-flat minor |
| `Guns-Oil-Drugs-Suno-Prompt.txt` | Guns, Oil, Drugs — cinematic war-dub boom-bap running the whole tutorial: the triangular trade, the legal dope paradise of the 1800s with its five open doors, the 13th Amendment loophole and the prison numbers, the Contras and the crack pipeline, the poppy coming home from the war, and the chemistry built to bind the pigment; siren, radio static and bomb drops over a blown-out half-time drum, 81 BPM, C minor |
| `Pulling-The-Tricks-Suno-Prompt.txt` | Pulling the Tricks — trap hip-hop with old-school Motown bones at 93 BPM: one woman takes apart the man who counts women, calls them witches and hoes, keeps a wife at home and a secret at night, then leaves him the quiet house; the chorus is his own line quoted back at him, solo female rap with no male voice and no singing, G minor verses lifting to B-flat major |
| `Eat-It-Suno-Prompt.txt` | Eat It — 1987 lush R&B-pop ballad at 105 BPM, A-flat minor: opens at the grave with his wife talking to him, rewinds once to the first bag he ate in the driveway so she would not see, then runs forward through the meals he kept buying, her begging him to stop, the warnings he waved off and the Thursday night his heart stopped, closing back at the headstone with the food he wanted set on the ground; low velvety male lead, stacked close harmonies crooning "eat it" sixteen times, spoken female frame, soft programmed drums and glassy synth bells |
| `Work-This-Shit-Out-Suno-Prompt.txt` | Work This Shit Out — live massed-choir vamp band: female lead belts the "work this shit out" hook over a thirty-voice choir, live drums, handclaps, Hammond B3 and horns, while a male lead tells the everyday grind plain — the alarm, the paycheck gone by Monday, the body wearing out, the people who smile and take, the news, and the night loop of screen, plate and bottle; 122 BPM, B-flat minor verses lifting to D-flat major |
| `The-Healing-Crisis-Suno-Prompt.txt` | The Healing Crisis — trap hip-hop taught as a lesson in four parts: the load and why the crisis comes, the direction healing moves, the cream and the prescription as suppression, the drain and the one-month-per-year rule, then the body as the only doctor worth trusting; five spoken-into-rap lessons around a call-and-response chorus kept as given and run five times, 132 BPM, B minor |

## The register — read this before writing anything new

Every song that exists, with the lane it already occupies. A new song picks a
lane, tempo and key that no row here already holds, and a hook idea that is not
already spent.

| Song | Lane | Tempo / key | Sheet |
|---|---|---|---|
| Can't Look Away | R&B into hip-hop: female lead, wide soul choir, one double-time rap break, spoken bridge | 74, B-flat minor | saved |
| Egyptian Symbol | Hip-hop Egyptian dance craze: chant hook, claps-only breakdown, dance challenge | 90 into 120, E Phrygian dominant, last chorus to F-sharp minor | saved |
| Day One | Jersey-club rap anthem | 138, C minor | saved |
| Days Are Numbered | Soul R&B ballad, slow 6/8 shuffle | 74, B-flat major | saved |
| Days Are Numbered (R&B/trap) | R&B trap, half-time | 140, B-flat minor | saved |
| I Can Change, You Can Change | Hip-hop, six rappers and eight choruses | 92 then 104, A minor | saved |
| I Can Change, You Can Change (one track) | Same song, single generation | 96, A minor | saved |
| Jersey Club | Jersey-club rap cypher | 136, no key named | saved |
| Live It Now | Soca | 135, D major | saved |
| Past The Shine | Slow, spacious hip-hop | 82, minor | saved |
| Ring And A Crown | Afrobeats/R&B, ladies' night | 104, A major | saved |
| Same Light | Soul ballad | 70, D major | saved |
| Same Light (hip-hop) | Mid-90s Chicago soul boom-bap | 90, C minor | saved |
| Two Step | Early-'90s West Coast pop-rap | 102, G major | saved |
| Stop It | Hardcore Down South protest rap, slow half-time 808, stop/they-killing-us chant | 76, F minor | saved |
| I'm Here to Make You Remember | Southern country-soul, family account-book narrative, female lead and male harmony | 84, E minor | saved |
| Free Your Mind | Slow late-'60s soul-funk, spoken-sung male lead, female answer, direct named-belief critique | 69, A-flat minor | saved |
| Informed Consent | HBCU marching-band protest rap, hearing-room debate, male and female rappers vs. a WHO representative; extended cut adds a compensation round and a maternal-mortality verse | 94, G minor | saved |
| Just Me and You | Slow hip-hop love song, husband-and-wife push-and-pull, whispered taunts and ad-libs | 72, D minor | saved |
| Homicide on a Plate | Industrial boom-bap/horrorcore protest rap, direct food-industry indictment | 96, E-flat minor | saved |
| Revolt of the Guards | Hardcore bottom-up history duet: raspy male growl against a deep commanding female lead, traded bars, crowd "bottom up" chant, spoken bridge and outro | 86, C-sharp minor | saved |
| Mass Overdose | Cinematic conscious hip-hop, mass-poisoning indictment and awakening chant | 80, F-sharp minor | saved |
| Misery | R&B soul trap with Afrobeats elements, addiction loop, layered harmonies and screechy bridge rap | 100, G minor | saved |
| Walking Dead | Multi-region hardcore rap (East Coast, West Coast, Down South, Up North, UK drill, Brazilian baile funk), mental-exorcism spoken word | 140, D minor | saved |
| Winner in Life | Triumphant trading anthem, heartbroken-to-victorious, fast tongue-twister verses, half-time chorus, 7x "I am winner" chant and ad-libs | 88, B minor | saved |
| God Queen | Seductive, synthesizer-free, all-female Black-woman rebirth anthem, spoken-word verses, four-cycle "wake the fuck up" chant chorus, female choir | 91, C-sharp minor | saved |
| God Queen (hip-hop) | Whispered tongue-twist hip-hop duet: the God Queen drops the lowdown on society's lies to people told not to ask, female rapper leads the verses, male raps the chorus, no sung vocals | 97, A-flat major | saved |
| Rise Black Women | Militant all-female soul march, universal sisterhood, concealed-history truth-telling, call-and-response choir | 98, F minor | saved |
| Our Vows | R&B soul trap piano ballet wedding duet, two love letters, soulful male/female harmony | 68, E-flat major | saved |
| You Are Not a Sewer | Spoken-word soul-rap | 88, D minor | saved |
| Revolt of the Guards (Down South) | Down South hardcore hip-hop duet, bottom-up history as indictment, raspy male growl against a commanding female alto, call-and-response hook | 79, E-flat minor | saved |
| I Ain't Buying It | Very fast club hip-hop hook over the whole bottom-up ledger chanted as background ad-libs, crowd-chant title hook | 168, G major | saved |
| Dad | Hardcore sentimental hip-hop, a son's letter to his father killed when he was four, spoken-sung verses, raw sung chorus, soul-trap R&B harmonies, soft female answer on the last chorus | 90, A-flat minor | saved |
| Paid in Applause | Cinematic trap-horror confession, low half-rapped male lead, whispered doubles, one cold female answer, eight 16-bar verses and eight choruses | 87, B-flat minor | saved |
| Revelation of the Mind | Raw boom-bap battle rap, sneering conversational male lead, punch-ins, jeering crowd ad-libs | 95, E minor | saved |
| Unite | Fast late-'90s-style club-rap unity anthem, sparse synth stabs, shouted chant hook with the chant running under every section | 93, F-sharp major | saved |
| Slow Grind '99 | Slow-burn trap slow jam, freaky slow dancing with '90s appeal, breathy male tenor, whispered ad-libs, soft female answer, half-rapped bridge | 71, G-sharp minor | saved |
| What I Came to Prove | Fast Jersey-club party rap with drill 808s: whole-hood chant hook, male and female trading party bars, crowd call-and-response, hands-up dance break | 141, F major | saved |
| Dig | Slow hypnotic conscious rap: a man digs through focus, discipline and the trauma he stopped running from, felt piano and cello over one four-chord loop, chant hook | 64, G-flat major | saved |
| Da Dope Man | Warm communal soul-rap, block-party economics: the corner flipped from product to free school, clinic, food, housing, utilities and interest-free loans with a year of forgiveness; anti-drug, anti-pimping, anti-debt, crowd chant hook | 85, E major | saved |
| Smile | Slow soul-trap mask-off indictment: sweet fake friends who steal, cheat and smile through it, and the public self-love that hides self-harm behind a closed door; music-box celesta, whispered double under every parenthetical, crowd answer on the outro | 66, C major | saved |
| Glide | 1990s R&B club bounce x experimental trap-soul dance record fusing hip-hop, Brazilian baile funk, UK drill, New York drill, Jersey club and Chicago house; eight 4-bar verses around one chant hook | 130, B major | saved |
| Fuckn the Police | New York drill protest record: the hallway at nine, the stop in the mirror, the report that says something else, the court date in the morning; shouted chant hook, no sung melody | 143, F-sharp minor | saved |
| The Room Upstairs | Piano-led boom-bap duet: the public holiday as decoy, the private ceremony for the few; lone upright piano, kick, tight snare, closed hat, sub-bass on beat four of every bar, male tenor then female alto then traded duet | 83, F minor | saved |
| The Room Upstairs (Named Days) | Alternate lyric for The Room Upstairs: same piano-led boom-bap duet, same male/female/duet structure, with Christmas, Easter, Valentine's, the Fourth of July and Halloween named outright | 83, F minor (same lane as The Room Upstairs) | saved |
| Nobody Owns the Block | Hardcore soul-funk hip-hop dedication: St. Louis Crips/Bloods color violence and the red lines behind it; 1970s wah-funk lead guitar, clavinet, Rhodes, horn stabs, string swell, live boom-bap break, raspy male rap verses, female soul lead on the hook and bridge, small vocal group answers | 91, D minor | saved |
| I Wish I Was a Kid Again | Miami bass/electro-funk club rap with a bright organ-and-choir lift: fast chant hook, spoken intro, male rap lead with crowd answers, and a childhood account from four to twelve and after — grief, the social security check, hunger, beatings, abuse, bullying, and the turn to raise that boy right | 128, A minor verses lifting to C major on the hook | saved |
| Work This Shit Out | Live massed-choir vamp band: female lead belting a call-and-response chant hook over a thirty-voice choir, real drums, handclaps, tambourine, Hammond B3, walking bass and a horn section; male lead plain and conversational on the verses, last hook up a key and double-time ride-out | 122, B-flat minor verses lifting to D-flat major | saved |
| The Healing Crisis | Hip-hop trap in teaching form: five lessons over 808s — what a healing crisis is, the inside-out and top-down direction, suppression moving the fire deeper, drainage before herbs, one month of healing per year of damage, and the body as the only doctor worth trusting; a patient answers the teacher back in every hook, five times | 132, B minor | saved |
| Ugly | Dreamy atmospheric trap, melodic trap-soul: the grading of bodies, ability, color, culture, schooling, style and taste, then the same judgment turned inward behind a closed door; glassy bells, reversed pads, filtered keys, deep gliding 808, triplet hats, whispered doubles, airy female answer, second verse in the relative minor | 118, D-flat major with verse two in B-flat minor | saved |
| Guns, Oil, Drugs | Cinematic war-dub boom-bap: blown-out kick, marching snare rolls, timpani, sub-bass drops, air-raid siren textures, shortwave static and tape hiss under a hard low half-spoken male lead; the four-lesson history as one record, hook kept as given with the walkie-talkie answer and the bomb | 81, C minor | saved |
| Pulling the Tricks | Motown-soul trap: tambourine on two and four, foot stomps and handclaps, a walking Jamerson-style bass, upright piano, string stabs, horns and a wordless group hum under rolling 808s and trap hats, one woman rapping the whole song with no male voice and no sung vocal; the double standard, the counting, the ego trip, the soul ties and the down-low alibi | 93, G minor verses lifting to B-flat major | saved |
| Eat It | 1987 lush R&B-pop ballad: soft programmed drums, round synth bass, wide analog pads, glassy synth bells, Rhodes, shakers and congas, wind chimes, long plate reverb; a low velvety lead with stacked close harmonies on the hook, a woman's spoken lines at the grave; the bag eaten in the driveway, her begging him to stop, the meals he kept buying, the warnings waved off, the Thursday night, and "eat it" sixteen times | 105, A-flat minor | saved |
| Living It Up (Putting It Down) | — | — | chat only |
| Freedom LLC | — | 90 (beat exists in `artifacts/`), no key named | chat only |
| U R Loved | — | — | chat only |
| Say It Back | — | — | chat only |
| How Many Wanna Die for the Revolution | Also a 174 BPM jungle remix | 174 (remix) | chat only |
| Willing to Die for the Revolution | — | — | chat only |
| Selling Your Crown | Soul version and trap version | — | chat only |
| Turn A Blind Eye | — | — | chat only |
| I Love You (Better Place) | — | — | chat only |
| Are You Really Ready | — | — | chat only |
| Wrong Hands | — | — | chat only |

Note: Can't Look Away and Days Are Numbered share 74 BPM but not a key and not a
groove (minor, hip-hop turn and full choir against a major-key 6/8 soul ballad).
If a future song wants 74, take a different key and a different backbeat.

Note: Pulling the Tricks and Unite share 93 BPM and nothing else — Motown-soul trap in G minor against a fast club chant in F-sharp major.

## Not in here yet

These were written and delivered in the chat, and were never saved as files:
Living It Up (Putting It Down), Freedom LLC, U R Loved, Say It Back, How Many
Wanna Die for the Revolution (and its 174 BPM jungle remix), Willing to Die for
the Revolution, Selling Your Crown (soul and trap versions), Turn A Blind Eye,
I Love You (Better Place), Are You Really Ready, Wrong Hands.

They go here as files when they are pasted back in, not into the app.

## The one rule this folder keeps

The app's house rule holds here too: where a reference track was named, the song
is written for that lane and never claims to reproduce it. Every style field
says "original lyrics, melody, vocal cadence and drum pattern" for that reason.
