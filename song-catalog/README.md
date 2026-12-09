# Songs

> **RULE: never mix music with the app.** Not a file, not a folder, not a link,
> not a build step, not a page. The app is `TurnSomeDayIntoOneday/` and it knows
> nothing about this folder; this folder knows nothing about the app except that
> it is not here. Nothing gets imported either way, and no song is ever shipped
> inside the app or served from it.
>
> **RULE: the prompt format is locked — read `song-catalog/PROMPT-RULES.md` first.**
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
| `More-Dead-Than-Alive-Suno-Prompt.txt` | More Dead Than Alive — hardcore punk-rap with metal guitars at 99 BPM in A-flat minor: a Bronx detox chair and an armored truck in one frame, the wardens' room and the twenty-four steps, Marion and the 1972 petition that got no answer, Thorazine to Prolixin to Haldol as the price of leaving the box, and the closing charge that the cell was the trial run for the street; low shouted male lead, a room of male voices on the hook, no singing, no synths |
| `You-Liar-Suno-Prompt.txt` | You Liar — 1970s soul-sample R&B with modern Afrobeats and hip-hop at 65 BPM in D-flat minor: a chopped vinyl soul loop under a female lead rapper and a deep baritone singer, the full male choir answering "you liar" on a chorus run twice after every verse, and the lie of inferiority taken apart — the skull ruler, the three-fifths ledger, the jammed gun, the check and the binder, and the chains under the pedestal |
| `Fight-Fight-Fight-Fight-Suno-Prompt.txt` | Fight Fight Fight Fight — massed-crowd freedom anthem at 77 BPM in C-sharp major: marching half-time stomp, live snare rolls, timpani, brass stabs and a handclap wall under a lion roaring the whole way through, a raspy male rapper and a sharp female rapper trading with a male tenor and a female alto, five 4-bar verses and the crowd chanting "fight" thirty-two times on every chorus; one world, one cause, peoplemacracy, happiness, justice and peace |
| `Celebrate-Yourself-Suno-Prompt.txt` | Celebrate Yourself — lyrics only, no audio prompt: a slow self-inventory through the borrowed story in the mirror, the list of things done to be approved against the list of things actually loved, and the person found underneath, ending in happiness, peace and tranquility |
| `The-World-March-Suno-Prompt.txt` | The World March — new-age hip-hop at 89 BPM in D Mixolydian on the same marching beat: live snare and floor tom, congas, djembe, shakers, tambourine, warm upright bass, weightless pads, kalimba, bamboo flute, glassy keys and vinyl crackle; a calm male rapper and a clear female rapper trading four 8-line verses half-sung, a wide choir and a crowd of thousands on the given "we are the world / we are the people" hook, five airings |
| `Get-Out-Suno-Prompt.txt` | Get Out — hard hip-hop at 101 BPM in G Phrygian: heavy half-time backbeat, cracking snare, mechanical percussion, distorted sub bass, dusty electric keys and a two-note brass stab, a hoarse male rapper up close and out of breath on three 8-line verses about a job that drains and breaks the body, a crowd of workers shouting the given "get out while you alive" / "knockout it" hook in unison |
| `I-Will-Always-Love-You-Money-Suno-Prompt.txt` | I Will Always Love You (Money) — love song in cinematic soul-hip-hop at 75 BPM in C Dorian: slow dragging boom-bap pocket, dusty snare, tape hiss, sad Rhodes, walking upright bass, muted trumpet, slow strings and a doo-wop backing group; a cracked male rapper and a hard female rapper confessing the same affair with money — he gave her his mornings, his wife and his kids and dropped dead the morning he meant to retire, she bought her a Jag and a closet of tags and got robbed in the street — and the hook sung as the given "I will always love you..., (money)" with the room shouting money back, four airings |
| `Ok-Suno-Prompt.txt` | Ok — deadpan soul-rap at 108 BPM in E-flat major: a comfortable man says ok to every bad deal — the rent, the job, the people who get over on him, the news, the doctor — opening on the spoken "if it's ok with you, then it's ok with me", three verses each closing on ok, and an eight-line chorus answering every line with okay |
| `Ten-More-Suno-Prompt.txt` | Ten More — lyrics only, no audio prompt: a 5 a.m. set with nobody watching, the reasonable lying voice in the middle of every rep, the bar, the shake, and why it gets done at all; the hook counts ten more after the ten, spoken intro and a counted outro |
| `Cardio-Blast-Suno-Prompt.txt` | Cardio Blast — lyrics only, no audio prompt: the workout rewritten as pure cardio, HIIT intervals at 40 on and 20 off — the warm-up that lies, the calm voice saying sit down in round four, the stitch, the rope, the buzzer, the mat, the counted outro |
| `X-and-Im-Proud-Suno-Prompt.txt` | X and I'm Proud — East Coast block-party boom-bap at 111 BPM in C minor: the Stolen Legacy argument as a rise-up hype dance record — Athens killed Socrates, sold Plato and ran Aristotle out, Alexander's army took the shelves and the school became a translation desk, Luxor's seven arts and forty-two books, a bibliography no one man could have written, Pythagoras and Plato's two-horse chariot, the textbooks and the Greek letters on the yard, and the X taken back; the chorus runs the given "you feel it" lines into a four-time "X, and I'm proud" chant, four airings |
| `Slow-Work-Suno-Prompt.txt` | Slow Work — slow '70s Philadelphia-soul bedroom soul-rap at 73 BPM in A-flat major: no argument and no dance floor, just the last hour of the night — shower-wet hair, the lamp on low, the glass set on the floor, a hand counting ribs, the second time slower than the first and the morning told to wait; low close male lead half-sung on the "slow work" hook, a female hum answering in the pauses, three verses, bridge and outro |
| `Express-Yourself-Suno-Prompt.txt` | Express Yourself — late-'80s West Coast funk-rap anthem at 106 BPM in E-flat minor, verses lifting to G-flat major: four plain verses on the mask men are taught to wear, the style that was ours before the camera, the talent with no door and no budget, and the corruption that wears a familiar face while the trauma gets hushed; the chorus is the given "all you gotta do now is" lead into sixteen "express yourself" lines, the whole chorus run four times |
| `The-Globe-Holders-Remix-Suno-Prompt.txt` | The Globe Holders (Remix) — lyrics only, no audio prompt, personal record: hardcore Down South protest rap at 78 BPM in B-flat minor, and the oppressor gives himself up in his own voice and says guilty to every count — the water, the seed, the pill and the price; the five gram rule and the dope he flew in himself; the test he made lie and the sixty thousand he cut; the cage that pays by the head, the contract, the count and the story — with a hard eight-line "guilty" chant four times and an outro that reads the four counts back; over a street recording of riot police marching in step, sirens, dogs barking and a crowd screaming for justice; new words written for the lane of Wise Intelligent's "The Globe Holders", never a copy of it |
| `I-Beg-You-From-My-Future-Self-Suno-Prompt.txt` | I Beg You (from my future self) — lyrics only, no audio prompt: a rap, the pasted words kept word for word inside three short-bar rap verses that open and close on new bars, plus a written intro where the future self sits on the bed, a bridge, and a bar that calls the drop out loud — the addictions to porn, food and junk TV, the warning that it catches up, and the organ-by-organ list of what is being destroyed — with a chorus of nothing but "stop" and "I beg you", eight times, run four times |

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
| More Dead Than Alive | Hardcore punk-rap: downtuned chugging metal guitars, live drums with tom rolls, bass locked to the guitars, no synths or samples, low shouted male lead half-spoken on the verses and full-throat on the hook, a room of male voices shouting the count back, no sung vocals; mentacide, the twenty-four steps, Marion, the drug chain, and the prisoner as the trial run for the street | 99, A-flat minor | saved |
| Ugly | Dreamy atmospheric trap, melodic trap-soul: the grading of bodies, ability, color, culture, schooling, style and taste, then the same judgment turned inward behind a closed door; glassy bells, reversed pads, filtered keys, deep gliding 808, triplet hats, whispered doubles, airy female answer, second verse in the relative minor | 118, D-flat major with verse two in B-flat minor | saved |
| Guns, Oil, Drugs | Cinematic war-dub boom-bap: blown-out kick, marching snare rolls, timpani, sub-bass drops, air-raid siren textures, shortwave static and tape hiss under a hard low half-spoken male lead; the four-lesson history as one record, hook kept as given with the walkie-talkie answer and the bomb | 81, C minor | saved |
| Pulling the Tricks | Motown-soul trap: tambourine on two and four, foot stomps and handclaps, a walking Jamerson-style bass, upright piano, string stabs, horns and a wordless group hum under rolling 808s and trap hats, one woman rapping the whole song with no male voice and no sung vocal; the double standard, the counting, the ego trip, the soul ties and the down-low alibi | 93, G minor verses lifting to B-flat major | saved |
| Eat It | 1987 lush R&B-pop ballad: soft programmed drums, round synth bass, wide analog pads, glassy synth bells, Rhodes, shakers and congas, wind chimes, long plate reverb; a low velvety lead with stacked close harmonies on the hook, a woman's spoken lines at the grave; the bag eaten in the driveway, her begging him to stop, the meals he kept buying, the warnings waved off, the Thursday night, and "eat it" sixteen times | 105, A-flat minor | saved |
| You Liar | 1970s soul-sample R&B x modern Afrobeats x hip-hop: chopped vinyl soul loop, Rhodes and strings, wah and clavinet, congas and horn swells over a log-drum pocket and swung boom-bap drums; female lead rapper on the verses, a deep baritone singer on the second, full male choir shouting the chorus, doubled after every verse; the science of inferiority, the hidden chains and "what happened to you" | 65, D-flat minor | saved |
| Fight Fight Fight Fight | Massed-crowd freedom anthem: marching half-time stomp, live snare rolls, timpani, brass stabs, low strings, distorted sub-bass, handclap wall and a lion roaring continuously underneath; male and female rapping and singing across five 4-bar verses, thousands of voices chanting "fight" thirty-two times per chorus, bridge on happiness, justice and peace | 77, C-sharp major | saved |
| Celebrate Yourself | Self-reflection and self-discovery into happiness, peace and tranquility: the mirror and the borrowed story, the two lists, the quiet room, the person underneath; lyrics only, no audio prompt written | — (no audio prompt) | saved |
| The World March | New-age hip-hop on a marching beat: live snare and floor tom, congas, djembe, shakers, tambourine, warm upright bass, weightless analog pads, kalimba, bamboo flute, glassy keys, vinyl crackle and a wide choir over a crowd of thousands; male and female rappers half-sung on four 8-line verses, the given hook sung five times, bridge on one step and a million | 89, D Mixolydian | saved |
| Get Out | Hard hip-hop: half-time backbeat, cracking snare, chest-deep kick, mechanical percussion from bolts and sheet metal, distorted sub bass, dusty electric keys, two-note brass stab, handclaps and a low male gang vocal; hoarse male rapper on three 8-line verses about physical labor in a toxic job, the given hook shouted by a crowd of workers, bridge on the cell you built and the door that was open | 101, G Phrygian | saved |
| I Will Always Love You (Money) | Love song in cinematic soul-hip-hop: the same slow dragging boom-bap pocket, weighty kick, dusty snare, tape hiss, empty room, sad Rhodes, walking upright bass, muted trumpet, slow string swell and a doo-wop backing group; male and female rappers confess the same affair with money, the hook is a room crooning the given "I will always love you..., (money)" four times per chorus and four airings, money shouted back on every line; verse one the man who gave money his mornings, his wife and his kids and dropped dead the morning he meant to retire, verse two the woman who worked three places and bought money a Jag, then got robbed | 75, C Dorian | saved |
| Ok | Deadpan slacker soul-rap, flat conversational male lead with a bored female voice answering the parentheticals: lazy two-step drums, brushed snare, finger snaps, warm Rhodes, upright bass, wah guitar, muted trumpet, baritone sax and vinyl crackle; the comfortable man who says ok to the rent, the job, the freeloaders, the news and the doctor, spoken intro and an eight-line okay chorus | 108, E-flat major | saved |
| Ten More | Workout song, lyrics only, no audio prompt written: the cold floor before the day starts, the voice in the middle of every set that says you did enough, the shaking hand after the bar, and the reason it's done — the stair, the kept word, the day already met; hook counts ten more after the ten | — (no audio prompt) | saved |
| Cardio Blast | Cardio workout song, lyrics only, no audio prompt written: 40-on/20-off intervals, the bargaining voice in the middle rounds, the side stitch and the rope, the buzzer and the floor, the quiet after; rewrite of the workout idea as pure cardio | — (no audio prompt) | saved |
| X and I'm Proud | Late-'80s East Coast block-party boom-bap rise-up anthem: Athens as a city that killed its own philosophers, the library seized and translated under a Greek name, Luxor's seven liberal arts and forty-two books, the impossible single-author bibliography, Pythagoras and Plato's chariot, the literature that calls Africa backward, the Greek letters on the yard, and the X reclaimed; chopped soul-vocal loop, horn stab, hype man, female answer, hundred-voice chant hook | 111, C minor | saved |
| Slow Work | Slow '70s Philadelphia-soul-sample bedroom soul-rap: soft live drums, brushed snare behind the beat, finger snaps and shaker, round upright bass, warm electric piano, muted clean guitar, vibraphone answer and a slow string swell in the bridge; low close male lead almost talking, half-sung on the hook, breath audible, female hum answering his pauses and one line alone at the end; the night slowed to hands, hair, breath and time | 73, A-flat major | saved |
| Express Yourself | Late-'80s West Coast funk-rap anthem: drum machine kick and fat snare with tambourine and handclaps, slap bass on the one, muted wah guitar, bright horn stabs, electric piano and a synth-brass hook; a young male rapper half-shouted over a sixty-voice gang chant with a female answer on every line, verses dry and close, chorus wide with short tape delay; four verses on feelings, style, talent and corruption, and a sixteen-line "express yourself" chant run four times | 106, E-flat minor verses lifting to G-flat major | saved |
| The Globe Holders (Remix) | Hardcore Down South protest rap in the "Stop It" pocket, lyrics only, no audio prompt saved, personal record: slow half-time 808, cracking snare, dusty Rhodes, low brass and a distant crowd; a hoarse male rapper dry and up close with punch-in doubles, and a few hundred voices shouting a hard eight-line "guilty" chant and answering back over claps and stomp; the oppressor confesses in the first person count by count — the water, the seed, the pill and the price, the five gram rule and the dope he flew in, the test he made lie and the sixty thousand he cut, the cage that pays by the head and the count — and in the bridge he says he is not sorry, only scared; over a street recording of riot police marching in step, sirens, dogs barking and a crowd screaming for justice; new words in the reference lane, never a copy | 78, B-flat minor | saved |
| I Beg You (from my future self) | Rap over a hip-hop pop beat with light Cuban highlights, lyrics only, no audio prompt saved: hard 808 and cracking snare, tight triplet hats, handclaps and tambourine, a nylon-string tres montuno, soft congas, timbales and cowbell, upright bass pluck doubling the 808; a male rapper locked to the pocket on short punchy bars with punch-in doubles, never spoken and never sung; a full beat drop before every chorus, where he shouts stop and begs, cracked and furious, the stop echoed three times in a long slap delay; the given words kept word for word inside three rap verses wrapped in new bars, a written intro where the future self sits on the bed, a bridge and a bar that calls the drop out loud — the addictions to porn, food and junk TV, the warning, the organ list — and a chorus of "stop" and "I beg you" eight times, four airings | 98, E minor | saved |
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
